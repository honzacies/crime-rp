import { EmbedBuilder, Message, OmitPartialGroupDMChannel } from "discord.js"
import { Console, Discord } from "../Index"
import { UserSchema } from "../database/UserSchemas"
import { ConfigSchema } from "../database/ConfigSchema";
const TicketSchema = require("../database/TicketSchema");
import Levenshtein from "fast-levenshtein";
import moment from "moment";

interface AntiSpamMessage {
    id: string,
    content: string
}

interface AntiSpamInfo {
    userId: string,
    lastMessage: string,
    firstMessageId: string,
    nextMessages: AntiSpamMessage[]
    flagCount: number,
    recentlySent: number,
    time: number
}

export default async function AntiSpam(Message: OmitPartialGroupDMChannel<Message<boolean>>) {
    const ClientConfig = await ConfigSchema.findOne();
    if (!ClientConfig) {
        Console.logError(`[AntiSpam] Konfigurace nenalezena`);
        return;
    }

    const AntiSpamConfig = ClientConfig?.AntiSpam;
    const CurrentSpamInfo = Discord.AntiSpam.get(Message.author.id);
    const CurrentMessage = Message.content;
    const PreviousMessage = CurrentSpamInfo?.lastMessage || "";

    // pokud je disableInTickets a jedna se o ticket, tak ignorujeme
    const Ticket = await TicketSchema.findOne({ channelId: Message.channel.id });
    if (AntiSpamConfig?.disableInTickets && Ticket) {
        return;
    }

    // pokud je v excludeChannels, tak ignorujeme
    if (AntiSpamConfig?.excludeChannels?.includes(Message.channel.id)) {
        return;
    }

    // pokud neni zapnut
    if (!AntiSpamConfig?.isEnabled) {
        return;
    }

    // pokud je zprava hodne podobna, zapise
    const Similarity = CheckMessageSimilarity(PreviousMessage, CurrentMessage);
    // @ts-ignore
    if (Similarity >= AntiSpamConfig?.whenFlagSimilarity) {
        await HandleSimilarMessage(Message, CurrentSpamInfo, AntiSpamConfig, CurrentMessage);
        return;
    }

    // pokud je spam info, tak zkontroluje
    if (CurrentSpamInfo) {
        await UpdateSpamInfo(Message, CurrentSpamInfo, CurrentMessage);
    }
}

function CheckMessageSimilarity(PreviousMessage: string, CurrentMessage: string): number {
    const Distance = Levenshtein.get(PreviousMessage, CurrentMessage, {useCollator: true});
    const MaxLength = Math.max(PreviousMessage.length, CurrentMessage.length);
    return (1 - Distance / MaxLength) * 100;
}

async function HandleSimilarMessage(Message: OmitPartialGroupDMChannel<Message<boolean>>, CurrentSpamInfo: AntiSpamInfo | undefined, AntiSpamConfig: any, CurrentMessage: string) {
    Discord.AntiSpam.delete(Message.author.id);
    Discord.AntiSpam.set(Message.author.id, {
        userId: Message.author.id,
        lastMessage: CurrentMessage,
        firstMessageId: CurrentSpamInfo ? CurrentSpamInfo.firstMessageId : Message.id,
        flagCount: CurrentSpamInfo ? CurrentSpamInfo.flagCount + 1 : 1,
        nextMessages: CurrentSpamInfo ? [...CurrentSpamInfo.nextMessages, {
            id: Message.id,
            content: CurrentMessage
        }] : [{id: Message.id, content: CurrentMessage}],
        recentlySent: CurrentSpamInfo ? CurrentSpamInfo.recentlySent + 1 : 1,
        time: 0
    });

    if (CurrentSpamInfo && CurrentSpamInfo.flagCount >= 5) {
        await IssueTimeout(Message, CurrentSpamInfo, AntiSpamConfig, "Spam");
        Discord.AntiSpam.delete(Message.author.id);
    }
}

async function UpdateSpamInfo(Message: OmitPartialGroupDMChannel<Message<boolean>>, CurrentSpamInfo: AntiSpamInfo | undefined, CurrentMessage: string) {
    // @ts-ignore
    const NewFlagCount = CurrentSpamInfo.flagCount + 1;
    // @ts-ignore
    const NewRecentlySent = CurrentSpamInfo.recentlySent + 1;
    // @ts-ignore
    const NewNextMessages = [...CurrentSpamInfo.nextMessages, {id: Message.id, content: CurrentMessage}];

    Discord.AntiSpam.delete(Message.author.id);
    Discord.AntiSpam.set(Message.author.id, {
        userId: Message.author.id,
        lastMessage: CurrentMessage,
        // @ts-ignore
        firstMessageId: CurrentSpamInfo.firstMessageId,
        flagCount: NewFlagCount,
        nextMessages: NewNextMessages,
        recentlySent: NewRecentlySent,
        // @ts-ignore
        time: CurrentSpamInfo.time,
    });

    if (NewRecentlySent >= 5) {
        const CurrentTimestamp = Message.createdTimestamp;
        // @ts-ignore
        const DifferenceSeconds = (CurrentTimestamp - CurrentSpamInfo.time) / 1000;
        if (DifferenceSeconds <= 8) {
            await IssueTimeout(Message, CurrentSpamInfo, {muteDurationMinutes: 15, MuteReason: "Spam"}, "Spam");
        }
    }
}

async function IssueTimeout(Message: OmitPartialGroupDMChannel<Message<boolean>>, CurrentSpamInfo: AntiSpamInfo | undefined, AntiSpamConfig: any, Reason: string) {
    const TimeoutDuration = AntiSpamConfig.muteDurationMinutes * 60 * 1000;

    let TimeoutEmbed = new EmbedBuilder()
        .setTitle(`Timeout`)
        .setDescription(`Byl ti udělen timeout za \`Spam\`.`)
        .setColor(`Red`)
        .setTimestamp()
        .setFooter({
            iconURL: Message.author.displayAvatarURL({ forceStatic: false }),
            text: `${Message.author.username} [${Message.author.id}]`
        });

    await Message.author.send({ embeds: [TimeoutEmbed] }).catch((e) => {
        if (e) return;
    });

    try {
        const ExpireDate = new Date();
        ExpireDate.setMinutes(ExpireDate.getMinutes() + 15);

        const Messages = [CurrentSpamInfo?.lastMessage, ...(CurrentSpamInfo?.nextMessages || [])];
        const Punishment = {
            type: "Timeout",
            reason: Reason,
            date: moment().format("DD/MM/YYYY HH:mm:ss"),
            expires: ExpireDate,
            messages: Messages
        };

        await UserSchema.updateOne({ userId: Message.author.id }, { $push: { 'moderation.history': Punishment } }, {upsert: true});
    } catch (e) {
        Console.logDebug(`[MessageCreate -> antiGhostPing -> MongoDB] Chyba: ${e}`);
    }

    Message.member?.timeout(TimeoutDuration, AntiSpamConfig.muteReason).catch((e: any) => {
        if (e) return;
    });

    // @ts-ignore
    const ToBeDeleted = [CurrentSpamInfo.firstMessageId, ...CurrentSpamInfo.nextMessages.map((msg: { id: any; }) => msg.id)];
    for (const NextMessageId of ToBeDeleted) {
        const FetchedMessage = await Message.channel.messages.fetch(NextMessageId);
        await FetchedMessage.delete().catch((e: any) => {
            if (e) return;
        });
    }
}