import {EmbedBuilder, Message, OmitPartialGroupDMChannel, TextChannel} from "discord.js";
import * as math from "mathjs"
import {ConfigSchema} from "../database/ConfigSchema";
import { Console } from "../Index";

let CurrentData = {
    CountingLastNumber: 0,
    CountingExpectNumber: 1,
    CountingLastUser: ""
}

export default async function Counting(Message: OmitPartialGroupDMChannel<Message<boolean>>) {
    const ClientConfig = await ConfigSchema.findOne();

    // neni config, ignore
    if(!ClientConfig) {
        Console.logError(`[Counting] Konfigurace nenalezena`);
        return;
    }

    const CountingConfig = ClientConfig?.Counting

    // neni zapnut
    if(!CountingConfig?.isEnabled) {
        Console.logDebug(`[Counting] Není zapnut, ignoruju...`)
        return
    }

    // je tohle vubec cislo?
    const isNumber = EvaluateExpression(Message.content)

    // pokud neni cislo a nebo se autor rovna CountingLastUser
    if(isNumber === null || Message.author.id === CurrentData.CountingLastUser) {
        Console.logDebug(`[Counting] Message.author.id === CurrentData.CountingLastUser, mažu zprávu...`)
        Message.delete().catch(e => { if(e) return })
        return
    }

    // pokud je to cislo a rovna se CountingExpectNumber
    if(isNumber === CurrentData.CountingExpectNumber) {

        // aktualizace dat
        CurrentData = {
            CountingLastNumber: isNumber,
            CountingExpectNumber: isNumber + 1,
            CountingLastUser: Message.author.id
        }

        console.log(`[Counting]`, {
            isNumber: isNumber,
            CurrentData: CurrentData
        })

        // pokud je zapnute reagovani za zpravy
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
        CurrentData = {
            CountingLastNumber: 0,
            CountingExpectNumber: 1,
            CountingLastUser: Message.author.id
        }
    }
}

export async function UpdateCurrentCount(CountingTextChannel: TextChannel) {
    const Messages = await CountingTextChannel.messages.fetch({ limit: 50, cache: true })

    if(Messages.size > 0) {
        for (const CountMessage of Messages.values()) {
            const EvalNumber = EvaluateExpression(CountMessage.content)

            // pokud EvalNumber neni null a cislo je integer
            if (EvalNumber !== null && Number.isInteger(Number)) {
                CurrentData = {
                    CountingLastNumber: EvalNumber,
                    CountingExpectNumber: EvalNumber + 1,
                    CountingLastUser: CountMessage.author.id
                }
                Console.logDebug(`[Counting] ${EvalNumber + 1}, ${CountMessage.author.id}, Predicted number is: ${EvalNumber + 2}`)
                return
            } else {
                return
            }
        }
    } else {
        CurrentData = {
            CountingLastNumber: 0,
            CountingExpectNumber: 1,
            CountingLastUser: ""
        }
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

export async function FetchCountingStats() {
    return CurrentData
}