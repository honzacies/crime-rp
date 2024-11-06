import { Message, OmitPartialGroupDMChannel, TextChannel } from "discord.js";
import * as math from "mathjs"
import { UpdateCounting, GetLastCountingStats } from "../events/MessageCreate";

const CorrectEmoji = '<:fajfka:1291771068935311453>'
const WrongEmoji = '<:krizek:1291771082159816866>'

export default async function Counting(Message: OmitPartialGroupDMChannel<Message<boolean>>) {
    const isNumber = EvaluateExpression(Message.content)
    const LastCountingStats = GetLastCountingStats()

    if(isNumber === null || Message.author.id === LastCountingStats.CountingLastUserId) {
        Message.delete().catch(e => { if(e) return })
        return
    }

    if(isNumber === LastCountingStats.CountingCurrentCount) {
        UpdateCounting(LastCountingStats.CountingCurrentCount + 1, Message.author.id)
        await Message.react(CorrectEmoji)
    } else {
        await Message.react(WrongEmoji)
        await Message.channel.send(`Špatné číslo! Začínáme znova od 1.`)
        UpdateCounting(1, "")
    }
}

export async function UpdateCurrentCount(CountingTextChannel: TextChannel) {
    const Messages = await CountingTextChannel.messages.fetch({ limit: 50, cache: true })

    for (const CountMessage of Messages.values()) {
        const EvalNumber = EvaluateExpression(CountMessage.content)

        if (EvalNumber !== null && Number.isInteger(Number)) {
            UpdateCounting(EvalNumber + 1, CountMessage.author.id)
            return
        }
    }

    UpdateCounting(1, "")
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