import { EmbedBuilder, TextChannel } from "discord.js"
import { Console, Discord } from "../Index"
import { GetLastCountingStats } from "./MessageCreate"
import { UpdateCurrentCount } from "../utils/Counting"

export default () => {
    Console.logDebug(`[Event] MessageDelete event byl načten`)
    Discord.on("messageDelete", async (Message) => {
        const LastCountingStats = GetLastCountingStats()

        if(Message.author?.bot) return

        if (Message.channel.id === LastCountingStats.CountingChannelId) {
            const channel = Message.channel as TextChannel
            await UpdateCurrentCount(channel)
        }

        if (Message.content && Message.content.length > 0) {
            let DeleteEmbed = new EmbedBuilder()
                .setTitle(`:wastebasket: Smazána zpráva`)
                .setDescription(`\`\`\`\n${Message.content}\`\`\``)
                .setColor(`Red`)
                .setFooter({ iconURL: Message.author?.displayAvatarURL({ forceStatic: false }), text: `${Message.author?.displayName} [${Message.author?.id}]` })

            Message.channel.send({ embeds: [DeleteEmbed] }).then((BotPreviousMessage) => {
                Message.attachments.forEach(attachment => {
                    let DeleteEmbed = new EmbedBuilder()
                        .setTitle(`:wastebasket: Smazána zpráva`)
                        .setDescription(`[Link](${attachment.proxyURL})`)
                        .setImage(attachment.proxyURL)
                        .setColor(`Red`)
                        .setFooter({ iconURL: Message.author?.displayAvatarURL({ forceStatic: false }), text: `${Message.author?.displayName} [${Message.author?.id}]` })

                    BotPreviousMessage.reply({ embeds: [DeleteEmbed] }).catch(e => { if (e) return })
                })
            }).catch(e => { if (e) return })
        } else {
            Message.attachments.forEach(Attachment => {
                let DeleteEmbed = new EmbedBuilder()
                    .setTitle(`:wastebasket: Smazána zpráva`)
                    .setDescription(`[Link](${Attachment.proxyURL})`)
                    .setImage(Attachment.proxyURL)
                    .setColor(`Red`)
                    .setFooter({ iconURL: Message.author?.displayAvatarURL({ forceStatic: false }), text: `${Message.author?.displayName} [${Message.author?.id}]` })

                Message.channel.send({ embeds: [DeleteEmbed] }).catch(e => { if (e) return })
            })
        }
    })
}