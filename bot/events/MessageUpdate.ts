import {EmbedBuilder, TextChannel} from "discord.js"
import {Console, Discord} from "../Index"
import {ConfigSchema} from "../database/ConfigSchema";

export default () => {
    Console.logDebug(`[Event] MessageUpdate event byl načten`)
    Discord.on("messageUpdate", async (OldMessage, NewMessage) => {
        if (OldMessage.author?.bot) return

        const ClientConfig = await ConfigSchema.findOne()

        function replacePlaceholders(message: string) {
            const replacements: { [key: string]: any } = {
                "{CurrentGuildName}": NewMessage.guild?.name,
                "{CurrentGuildId}": NewMessage.guild?.id,
                "{CurrentGuildMemberCount}": NewMessage.guild?.memberCount,
                "{CurrentGuildIconUrl}": NewMessage.guild?.iconURL({forceStatic: true, extension: "webp"}) || null,
                "{CurrentGuildOwnerMention}": `<@${NewMessage.guild?.ownerId}>`,
                "{CurrentGuildOwnerId}": NewMessage.guild?.ownerId,
                "{MessageAuthorMention}": `<@${NewMessage.author?.id}>`,
                "{MessageAuthorId}": NewMessage.author?.id,
                "{MessageAuthorIcon}": NewMessage.author?.displayAvatarURL({forceStatic: false}),
                "{MessageAuthorUsername}": NewMessage.author?.username,
                "{MessageAuthorDisplayName}": NewMessage.author?.displayName,
                "{OldMessage}": OldMessage.content,
                "{NewMessage}": NewMessage.content,
            }

            return message.replace(/{(.*?)}/g, (match) => {
                return replacements[match] || match;
            });
        }

        if (ClientConfig?.MessageLogs?.edited?.isEnabled) {
            if (OldMessage.content && OldMessage.content.length > 0 && OldMessage.content !== NewMessage.content) {
                let EditedEmbed = new EmbedBuilder()
                    .setAuthor({
                        iconURL: OldMessage.author?.displayAvatarURL({forceStatic: false}),
                        name: OldMessage.member?.nickname ? OldMessage.member?.nickname : OldMessage.author?.displayName || ""
                    })
                    .setTitle(replacePlaceholders(ClientConfig?.MessageLogs?.edited?.logMessage?.embed?.title || ""))
                    .setDescription(`**Kanál: ** <#${OldMessage.channel.id}>\n\u200b\n \`\`\`\n${OldMessage.content} -> ${NewMessage.content}\`\`\``)
                    .setColor(`#${ClientConfig?.MessageLogs?.edited?.logMessage?.embed?.color || "ffff00"}`)
                    .setFooter({
                        iconURL: replacePlaceholders(ClientConfig?.MessageLogs?.edited?.logMessage?.embed?.footer?.iconUrl || ""),
                        text: replacePlaceholders(ClientConfig?.MessageLogs?.edited?.logMessage?.embed?.footer?.text || "")
                    })

                if (ClientConfig?.MessageLogs?.edited?.logMessage?.embed?.timestamp) {
                    EditedEmbed.setTimestamp()
                }

                const Channel = NewMessage.guild?.channels.cache.get(ClientConfig?.MessageLogs?.edited?.channelId || "") as TextChannel
                Channel.send({embeds: [EditedEmbed]}).then((BotMessage) => {
                    if (OldMessage.attachments !== NewMessage.attachments) {
                        OldMessage.attachments.forEach(attachment => {
                            BotMessage.reply({embeds: [EditedEmbed]}).catch(e => {
                                if (e) return
                            })
                        })
                        NewMessage.attachments.forEach(attachment => {
                            const Channel = NewMessage.guild?.channels.cache.get(ClientConfig?.MessageLogs?.edited?.channelId || "") as TextChannel
                            Channel.send({embeds: [EditedEmbed]}).catch(e => {
                                if (e) return
                            })
                        })
                    }
                }).catch(e => {
                    if (e) return
                })
            } else {
                if (OldMessage.attachments === NewMessage.attachments) return
                if (OldMessage.attachments !== NewMessage.attachments) {
                    OldMessage.attachments.forEach(Attachment => {
                        let EditedEmbedAtt = new EmbedBuilder()
                            .setAuthor({
                                iconURL: OldMessage.author?.displayAvatarURL({forceStatic: false}),
                                name: OldMessage.member?.nickname ? OldMessage.member?.nickname : OldMessage.author?.displayName || ""
                            })
                            .setTitle(replacePlaceholders(ClientConfig?.MessageLogs?.edited?.logMessage?.embed?.title || ""))
                            .setDescription(`**Kanál: ** <#${OldMessage.channel.id}>\n\u200b\n [Link](${Attachment.proxyURL})`)
                            .setImage(Attachment.proxyURL)
                            .setColor(`#${ClientConfig?.MessageLogs?.edited?.logMessage?.embed?.color || "ffff00"}`)
                            .setFooter({
                                iconURL: replacePlaceholders(ClientConfig?.MessageLogs?.edited?.logMessage?.embed?.footer?.iconUrl || ""),
                                text: replacePlaceholders(ClientConfig?.MessageLogs?.edited?.logMessage?.embed?.footer?.text || "")
                            })

                        if (ClientConfig?.MessageLogs?.edited?.logMessage?.embed?.timestamp) {
                            EditedEmbedAtt.setTimestamp()
                        }

                        const Channel = NewMessage.guild?.channels.cache.get(ClientConfig?.MessageLogs?.edited?.channelId || "") as TextChannel
                        Channel.send({embeds: [EditedEmbedAtt]}).catch(e => {
                            if (e) return
                        })
                    })
                    NewMessage.attachments.forEach(Attachment => {
                        let EditedEmbedAtt = new EmbedBuilder()
                            .setAuthor({
                                iconURL: OldMessage.author?.displayAvatarURL({forceStatic: false}),
                                name: OldMessage.member?.nickname ? OldMessage.member?.nickname : OldMessage.author?.displayName || ""
                            })
                            .setTitle(replacePlaceholders(ClientConfig?.MessageLogs?.edited?.logMessage?.embed?.title || ""))
                            .setDescription(`**Kanál: ** <#${OldMessage.channel.id}>\n\u200b\n [Link](${Attachment.proxyURL})`)
                            .setImage(Attachment.proxyURL)
                            .setColor(`#${ClientConfig?.MessageLogs?.edited?.logMessage?.embed?.color || "ffff00"}`)
                            .setFooter({
                                iconURL: replacePlaceholders(ClientConfig?.MessageLogs?.edited?.logMessage?.embed?.footer?.iconUrl || ""),
                                text: replacePlaceholders(ClientConfig?.MessageLogs?.edited?.logMessage?.embed?.footer?.text || "")
                            })

                        if (ClientConfig?.MessageLogs?.edited?.logMessage?.embed?.timestamp) {
                            EditedEmbedAtt.setTimestamp()
                        }

                        const Channel = NewMessage.guild?.channels.cache.get(ClientConfig?.MessageLogs?.edited?.channelId || "") as TextChannel
                        Channel.send({embeds: [EditedEmbedAtt]}).catch(e => {
                            if (e) return
                        })
                    })
                }
            }
        }
    })
}