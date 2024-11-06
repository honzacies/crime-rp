import { EmbedBuilder, TextChannel } from "discord.js"
import { Console, Discord } from "../Index"

export default () => {
    Console.logDebug(`[Event] MessageUpdate event byl načten`)
    Discord.on("messageUpdate", async (OldMessage, NewMessage) => {
        if(OldMessage.author?.bot) return

        if (OldMessage.content && OldMessage.content.length > 0 && OldMessage.content !== NewMessage.content) {
            let EditedEmbed = new EmbedBuilder()
                .setTitle(`:pencil: Upravena zpráva`)
                .setDescription(`\`\`\`\n${OldMessage.content} -> ${NewMessage.content}\`\`\``)
                .setColor(`Yellow`)
                .setFooter({ iconURL: OldMessage.author?.displayAvatarURL({ forceStatic: false }), text: `${OldMessage.author?.username} [${OldMessage.author?.id}]` })

            const Channel = OldMessage.channel as TextChannel

            Channel.send({ embeds: [EditedEmbed] }).then((BotMessage) => {
                if (OldMessage.attachments === NewMessage.attachments) return

                OldMessage.attachments.forEach(attachment => {
                    let EditedEmbed = new EmbedBuilder()
                        .setTitle(`:pencil: Upravena zpráva (média z původní zprávy)`)
                        .setDescription(`[Link](${attachment.proxyURL})`)
                        .setImage(attachment.proxyURL)
                        .setColor(`Red`)
                        .setFooter({ iconURL: OldMessage.author?.displayAvatarURL({ forceStatic: false }), text: `@${OldMessage.author?.username} [${OldMessage.author?.id}]` })

                    BotMessage.reply({ embeds: [EditedEmbed] }).catch(e => { if (e) return })
                })

                if (OldMessage.attachments !== NewMessage.attachments) {
                    NewMessage.attachments.forEach(attachment => {
                        let EditedEmbed = new EmbedBuilder()
                            .setAuthor({ iconURL: OldMessage.author?.displayAvatarURL({ forceStatic: false }), name: OldMessage.member?.nickname ? OldMessage.member?.nickname : OldMessage.author?.displayName || "" })
                            .setTitle(`:pencil: Upravena zpráva (média z nové zprávy)`)
                            .setDescription(`[Link](${attachment.proxyURL})`)
                            .setImage(attachment.proxyURL)
                            .setColor(`Yellow`)
                            .setFooter({ iconURL: OldMessage.author?.displayAvatarURL({ forceStatic: false }), text: `${OldMessage.author?.username} [${OldMessage.author?.id}]` })

                        const Channel = OldMessage.channel as TextChannel
                        Channel.send({ embeds: [EditedEmbed] }).catch(e => { if (e) return })
                    })
                }
            }).catch(e => { if (e) return })
        } else {
            if (OldMessage.attachments === NewMessage.attachments) return

            OldMessage.attachments.forEach(Attachment => {
                let EditedEmbed = new EmbedBuilder()
                    .setAuthor({ iconURL: OldMessage.author?.displayAvatarURL({ forceStatic: false }), name: OldMessage.member?.nickname ? OldMessage.member?.nickname : OldMessage.author?.displayName || "" })
                    .setTitle(`:pencil: Upravena zpráva (média z původní zprávy)`)
                    .setDescription(`[Link](${Attachment.proxyURL})`)
                    .setImage(Attachment.proxyURL)
                    .setColor(`Yellow`)
                    .setFooter({ iconURL: OldMessage.author?.displayAvatarURL({ forceStatic: false }), text: `${OldMessage.author?.username} [${OldMessage.author?.id}]` })

                const Channel = OldMessage.channel as TextChannel
                Channel.send({ embeds: [EditedEmbed] }).catch(e => { if (e) return })
            })

            if (OldMessage.attachments !== NewMessage.attachments) {
                NewMessage.attachments.forEach(Attachment => {
                    let EditedEmbed = new EmbedBuilder()
                        .setAuthor({ iconURL: OldMessage.author?.displayAvatarURL({ forceStatic: false }), name: OldMessage.member?.nickname ? OldMessage.member?.nickname : OldMessage.author?.displayName || "" })
                        .setTitle(`:wastebasket: Upravena zpráva (média z nové zprávy)`)
                        .setDescription(`[Link](${Attachment.proxyURL})`)
                        .setImage(Attachment.proxyURL)
                        .setColor(`Yellow`)
                        .setFooter({ iconURL: OldMessage.author?.displayAvatarURL({ forceStatic: false }), text: `${OldMessage.author?.username} [${OldMessage.author?.id}]` })

                    const Channel = OldMessage.channel as TextChannel
                    Channel.send({ embeds: [EditedEmbed] }).catch(e => { if (e) return })
                })
            }
        }
    })
}