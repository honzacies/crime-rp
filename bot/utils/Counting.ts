import {EmbedBuilder, Message, OmitPartialGroupDMChannel, TextChannel} from "discord.js";
import * as math from "mathjs"
import { UpdateCounting, GetLastCountingStats } from "../events/MessageCreate";
import {ConfigSchema} from "../database/ConfigSchema";
import { Console } from "../Index";

export default async function Counting(Message: OmitPartialGroupDMChannel<Message<boolean>>) {
    const ClientConfig = await ConfigSchema.findOne();

    if(!ClientConfig) {
        Console.logError(`[Counting] Konfigurace nenalezena`);
        return;
    }

    const CountingConfig = ClientConfig?.Counting

    if(!CountingConfig?.isEnabled) {
        return
    }

    const isNumber = EvaluateExpression(Message.content)
    const LastCountingStats = GetLastCountingStats()

    if(isNumber === null || Message.author.id === LastCountingStats.CountingLastUserId) {
        Message.delete().catch(e => { if(e) return })
        return
    }

    if(isNumber === LastCountingStats.CountingCurrentCount) {
        UpdateCounting(LastCountingStats.CountingCurrentCount + 1, Message.author.id)
        if(CountingConfig?.reactToCorrectNumber && CountingConfig?.correctEmoji) {
            await Message.react(CountingConfig?.correctEmoji)
        }
    } else {
        if(CountingConfig?.reactToWrongNumber && CountingConfig?.wrongEmoji) {
            await Message.react(CountingConfig?.wrongEmoji)
        }
        if (CountingConfig?.wrongNumberMessage?.classic?.send !== true) {
            if (CountingConfig?.wrongNumberMessage?.embed?.send === true) {
                const EmbedColor = CountingConfig?.wrongNumberMessage?.embed?.color || "000000"

                let WrongNumberEmbed = new EmbedBuilder()
                    .setTitle(CountingConfig?.wrongNumberMessage?.embed?.title || "")
                    .setDescription(CountingConfig?.wrongNumberMessage?.embed?.description || "")
                    .setColor(`#${EmbedColor}`)

                if(CountingConfig?.wrongNumberMessage?.embed?.timestamp === true) {
                    WrongNumberEmbed.setTimestamp()
                }

                Message.channel.send({ embeds: [WrongNumberEmbed] })
            }
        } else {
            if(CountingConfig?.wrongNumberMessage?.classic?.content) {
                await Message.channel.send(CountingConfig?.wrongNumberMessage?.classic?.content)
            }
        }
        UpdateCounting(1, "")
    }
}

export async function UpdateCurrentCount(CountingTextChannel: TextChannel) {
    const Messages = await CountingTextChannel.messages.fetch({ limit: 50, cache: true })

    if(Messages.size > 0) {
        for (const CountMessage of Messages.values()) {
            const EvalNumber = EvaluateExpression(CountMessage.content)

            if (EvalNumber !== null && Number.isInteger(Number)) {
                UpdateCounting(EvalNumber + 1, CountMessage.author.id)
                Console.logDebug(`[Counting] ${EvalNumber + 1}, ${CountMessage.author.id}, Predicted number is: ${EvalNumber + 2}`)
                return
            }
        }
    } else {
        UpdateCounting(1, "")
    }
}

function EvaluateExpression(MessageContent: string) {
    try {
        const Expression = MessageContent.replace(/ln/g, 'log')
        const Result = math.evaluate(Expression)

        if (!Number.isInteger(Result)) {
            throw new Error("Tohle není integer")
        }

        return Result;
    } catch(e) {
        if(e) {
            return null;
        }
    }
}