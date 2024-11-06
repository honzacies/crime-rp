import { EmbedBuilder, Message, OmitPartialGroupDMChannel } from "discord.js"
import { Console, Discord } from "../Index"
import Levenshtein from "fast-levenshtein"
import moment from "moment"
import { UserSchema } from "../database/UserSchemas"

interface AntiSpamConfig {
    isEnabled: true,
    maxSimilarityPercent: number,
    maxFlagsBeforeMute: number,
    muteReason: string
}

export const AntiSpamConfig: AntiSpamConfig = {
    isEnabled: true,
    maxSimilarityPercent: 30,
    maxFlagsBeforeMute: 5,
    muteReason: "Spam"
}

export default async function AntiSpam(Message: OmitPartialGroupDMChannel<Message<boolean>>) {
    const CurrentSpamInfo = Discord.AntiSpam.get(Message.author.id)
    const CurrentMessage = Message.content
    const PreviousMessage = CurrentSpamInfo?.lastMessage || ""

    // vypocitame si podobnost
    const Distance = Levenshtein.get(PreviousMessage, Message.content, { useCollator: true })
    const MaxLength = Math.max(PreviousMessage.length, Message.content.length)
    const Similarity = (1 - Distance / MaxLength) * 100

    // pokud je zprava az moc podobna
    if (Similarity >= AntiSpamConfig.maxSimilarityPercent) {
        Discord.AntiSpam.delete(Message.author.id)
        Discord.AntiSpam.set(Message.author.id, {
            userId: Message.author.id,
            lastMessage: Message.content,
            firstMessageId: CurrentSpamInfo ? CurrentSpamInfo.firstMessageId : Message.id,
            flagCount: CurrentSpamInfo ? CurrentSpamInfo.flagCount + 1 : 0,
            nextMessages: CurrentSpamInfo ? [...CurrentSpamInfo.nextMessages, { id: Message.id, content: Message.content }] : [{ id: Message.id, content: Message.content }],
            recentlySent: CurrentSpamInfo ? CurrentSpamInfo.recentlySent + 1 : 1,
            time: 0
        })

        if (CurrentSpamInfo ? CurrentSpamInfo.flagCount : 1 >= 5) {
            const NewAntiSpamInfo = Discord.AntiSpam.get(Message.author.id)

            let TimeoutEmbed = new EmbedBuilder()
                .setTitle(`Timeout`)
                .setDescription(`Byl ti udělen timeout. Důvod: \`Spam\``)
                .setColor(`Red`)
                .setTimestamp()
                .setFooter({ iconURL: Message.author.displayAvatarURL({ forceStatic: false }), text: `${Message.author.username} [${Message.author.id}]` })

            Message.author.send({ embeds: [TimeoutEmbed] }).catch(e => {
                if (e) return
            })

            try {
                const ExpireDate = new Date()
                const Messages = []

                ExpireDate.setMinutes(ExpireDate.getMinutes() + 15)

                Messages.push(NewAntiSpamInfo?.lastMessage)

                if (NewAntiSpamInfo?.nextMessages) {
                    Messages.push(NewAntiSpamInfo?.nextMessages)
                }

                const Punishment = {
                    type: "Timeout",
                    reason: "Spam",
                    date: moment().format("DD/MM/YYYY HH:mm:ss"),
                    expires: ExpireDate,
                    messages: Messages
                }

                const User = await UserSchema.findOne({ userId: Message.author.id })

                if (User) {
                    await UserSchema.updateOne({
                        userId: Message.author.id
                    }, {
                        $push: {
                            'moderation.history': Punishment
                        }
                    })
                } else {
                    await UserSchema.updateOne({
                        userId: Message.author.id
                    }, {
                        $push: {
                            'moderation.history': Punishment
                        }
                    })
                }
            } catch (e) {
                if (e) {
                    Console.logDebug(`[MessageCreate -> antiGhostPing -> MongoDB] Chyba při zapisování trestu: ${e}`)
                }
            }

            Message.member?.timeout(15 * 60 * 1000, AntiSpamConfig.muteReason).catch(e => {
                if (e) return
            })

            if (NewAntiSpamInfo) {
                const ToBeDeleted = [NewAntiSpamInfo.firstMessageId, ...NewAntiSpamInfo.nextMessages.map(message => message.id)]
                Message.channel.messages.fetch(NewAntiSpamInfo?.firstMessageId).then((FetchedMessage) => {
                    FetchedMessage.delete().catch(e => { if (e) return })
                })

                ToBeDeleted.forEach(NextMessage => {
                    Message.channel.messages.fetch(NextMessage).then((FetchedMessage) => {
                        FetchedMessage.delete().catch(e => { if (e) return })
                    })
                })

                Discord.AntiSpam.delete(Message.author.id)
            }
        }
        return
    }

    if (CurrentSpamInfo) {
        const NewFlagCount = CurrentSpamInfo.flagCount + 1
        const NewRecentlySent = CurrentSpamInfo.recentlySent + 1
        const NewNextMessages = [...CurrentSpamInfo.nextMessages]
        const FirstTime = CurrentSpamInfo.time

        NewNextMessages.push({ id: Message.id, content: CurrentMessage })

        Discord.AntiSpam.delete(Message.author.id)
        Discord.AntiSpam.set(Message.author.id, {
            userId: Message.author.id,
            lastMessage: Message.content,
            firstMessageId: CurrentSpamInfo.firstMessageId,
            flagCount: NewFlagCount,
            nextMessages: NewNextMessages,
            recentlySent: NewRecentlySent,
            time: CurrentSpamInfo.time
        })

        Console.logDebug(`[MessageCreate -> AntiSpam] Aktualizuji záznam`)

        if (NewRecentlySent >= 5) {
            const CurrentTimestamp = Message.createdTimestamp
            const DifferenceSeconds = (CurrentTimestamp - FirstTime) / 1000

            if (DifferenceSeconds <= 8) {
                Console.logDebug(`[MessageCreate -> AntiSpam] Uživatel odeslal ${NewRecentlySent} zpráv během 8s, dostává timeout`)

                let TimeoutEmbed = new EmbedBuilder()
                    .setTitle(`Timeout`)
                    .setDescription(`Byl ti udělen timeout. Důvod: \`Spam\``)
                    .setColor(`Red`)
                    .setTimestamp()
                    .setFooter({ iconURL: Message.author.displayAvatarURL({ forceStatic: false }), text: `${Message.author.username} [${Message.author.id}]` })

                Message.author.send({ embeds: [TimeoutEmbed] }).catch(e => {
                    if (e) return
                })

                const Info = Discord.AntiSpam.get(Message.author.id)

                Message.member?.timeout(15 * 60 * 1000, "Spam").catch(e => {
                    if (e) return
                })

                if (Info) {
                    try {
                        Message.channel.messages.fetch(Info?.firstMessageId).then((FetchedMessage) => {
                            FetchedMessage.delete().catch(e => { if (e) return })
                        })
                    } catch (e) {
                        if (e) return
                    }

                    try {
                        const ExpireDate = new Date()
                        ExpireDate.setMinutes(ExpireDate.getMinutes() + 5)

                        const Messages = []
                        Messages.push(Info?.lastMessage)
                        if (Info?.nextMessages) {
                            Messages.push(Info?.nextMessages)
                        }

                        const Punishment = {
                            type: "Timeout",
                            reason: "Spam",
                            date: moment().format("DD/MM/YYYY HH:mm:ss"),
                            expires: ExpireDate,
                            messages: Messages
                        }

                        const User = await UserSchema.findOne({ userId: Message.author.id })

                        if (User) {
                            await UserSchema.updateOne({
                                userId: Message.author.id
                            }, {
                                $push: {
                                    'moderation.history': Punishment
                                }
                            })
                        } else {
                            await UserSchema.updateOne({
                                userId: Message.author.id
                            }, {
                                $push: {
                                    'moderation.history': Punishment
                                }
                            })
                        }
                    } catch (e) {
                        if (e) {
                            Console.logDebug(`[MessageCreate -> antiGhostPing -> MongoDB] Chyba při zapisování trestu: ${e}`)
                        }
                    }

                    Info.nextMessages.forEach((NextMessage) => {
                        try {
                            Message.channel.messages.fetch(NextMessage.id).then((FetchedMessage) => {
                                FetchedMessage.delete().catch(e => { if (e) return })
                            })
                        } catch (e) {
                            if (e) return
                        }
                    })

                    try {
                        Message.channel.messages.fetch({ limit: 10 }).then((FetchedMessages) => {
                            FetchedMessages.forEach((FetchedMessage) => {
                                try {
                                    FetchedMessage.delete().catch(e => { if (e) return })
                                } catch (e) {
                                    if (e) return
                                }
                            })
                        })
                    } catch (e) {
                        if (e) return
                    }

                    Discord.AntiSpam.delete(Message.author.id)
                }
            }
        }
    }
}