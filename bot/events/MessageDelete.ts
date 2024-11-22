import {EmbedBuilder, TextChannel} from "discord.js"
import {Console, Discord} from "../Index"
import {GetLastCountingStats} from "./MessageCreate"
import {UpdateCurrentCount} from "../utils/Counting"
import {ConfigSchema} from "../database/ConfigSchema";

export default () => {
    Console.logDebug(`[Event] MessageDelete event byl načten`)
    Discord.on("messageDelete", async (Message) => {
        const LastCountingStats = GetLastCountingStats()

        if (Message.author?.bot) return

        if (Message.channel.id === LastCountingStats.CountingChannelId) {
            const channel = Message.channel as TextChannel
            await UpdateCurrentCount(channel)
        }

        const ClientConfig = await ConfigSchema.findOne()

        function replacePlaceholders(message: string) {
            const ThisChannel = Message.channel as TextChannel

            const replacements: { [key: string]: any } = {
                "{CurrentGuildName}" : Message.guild?.name,
                "{CurrentGuildId}" : Message.guild?.id,
                "{CurrentGuildMemberCount}" : Message.guild?.memberCount,
                "{CurrentGuildIconUrl}" : Message.guild?.iconURL({ forceStatic: true, extension: "webp" }) || null,
                "{CurrentGuildOwnerMention}" : `<@${Message.guild?.ownerId}>`,
                "{CurrentGuildOwnerId}" : Message.guild?.ownerId,
                "{MessageAuthorMention}" : `<@${Message.author?.id}>`,
                "{MessageAuthorId}" : Message.author?.id,
                "{MessageAuthorIcon}" : Message.author?.displayAvatarURL({forceStatic: false}),
                "{MessageAuthorUsername}" : Message.author?.username,
                "{MessageAuthorDisplayName}" : Message.author?.displayName,
                "{DeletedMessage}" : Message.content,
                "{DeletedMessageSentDate}" : Message.createdAt,
                "{DeletedChannelMention}" : `<#${Message.channel.id}>`,
                "{DeletedChannelName}" : ThisChannel.name,
                "{DeletedChannelId}" : Message.channel.id,
            }

            return message.replace(/{(.*?)}/g, (match) => {
                return replacements[match] || match;
            });
        }

        if (ClientConfig?.MessageLogs?.deleted?.isEnabled) {
            if (Message.content && Message.content.length > 0) {
                let DeleteEmbed = new EmbedBuilder()
                    .setTitle(replacePlaceholders(ClientConfig?.MessageLogs?.deleted?.logMessage?.embed?.title || ""))
                    .setDescription(`**Kanál: ** <#${Message.channel.id}>\n\u200b\n \`\`\`\n${Message.content}\`\`\``)
                    .setColor(`#${ClientConfig?.MessageLogs?.deleted?.logMessage?.embed?.color}`)
                    .setFooter({
                        iconURL: replacePlaceholders(ClientConfig?.MessageLogs?.deleted?.logMessage?.embed?.footer?.iconUrl || ""),
                        text: replacePlaceholders(ClientConfig?.MessageLogs?.deleted?.logMessage?.embed?.footer?.text || "")
                    })

                if(ClientConfig?.MessageLogs?.deleted?.logMessage?.embed?.timestamp) {
                    DeleteEmbed.setTimestamp()
                }

                const Channel = Message.guild?.channels.cache.get(ClientConfig?.MessageLogs?.deleted?.channelId || "") as TextChannel
                Channel.send({embeds: [DeleteEmbed]}).then((BotPreviousMessage) => {
                    Message.attachments.forEach(attachment => {
                        let DeleteEmbedAnother = new EmbedBuilder()
                            .setTitle(replacePlaceholders(ClientConfig?.MessageLogs?.deleted?.logMessage?.embed?.title || ""))
                            .setDescription(`**Kanál: ** <#${Message.channel.id}>\n\u200b\n [Link](${attachment.proxyURL})`)
                            .setImage(attachment.proxyURL)
                            .setColor(`#${ClientConfig?.MessageLogs?.deleted?.logMessage?.embed?.color}`)
                            .setFooter({
                                iconURL: replacePlaceholders(ClientConfig?.MessageLogs?.deleted?.logMessage?.embed?.footer?.iconUrl || ""),
                                text: replacePlaceholders(ClientConfig?.MessageLogs?.deleted?.logMessage?.embed?.footer?.text || "")
                            })

                        if(ClientConfig?.MessageLogs?.deleted?.logMessage?.embed?.timestamp) {
                            DeleteEmbedAnother.setTimestamp()
                        }

                        BotPreviousMessage.reply({embeds: [DeleteEmbed]}).catch(e => {
                            if (e) return
                        })
                    })
                }).catch(e => {
                    if (e) return
                })
            } else {
                Message.attachments.forEach(Attachment => {
                    let DeleteEmbed = new EmbedBuilder()
                        .setTitle(replacePlaceholders(ClientConfig?.MessageLogs?.deleted?.logMessage?.embed?.title || ""))
                        .setDescription(`**Kanál: ** <#${Message.channel.id}>\n\u200b\n [Link](${Attachment.proxyURL})`)
                        .setImage(Attachment.proxyURL)
                        .setColor(`#${ClientConfig?.MessageLogs?.deleted?.logMessage?.embed?.color}`)
                        .setFooter({
                            iconURL: replacePlaceholders(ClientConfig?.MessageLogs?.deleted?.logMessage?.embed?.footer?.iconUrl || ""),
                            text: replacePlaceholders(ClientConfig?.MessageLogs?.deleted?.logMessage?.embed?.footer?.text || "")
                        })

                    if(ClientConfig?.MessageLogs?.deleted?.logMessage?.embed?.timestamp) {
                        DeleteEmbed.setTimestamp()
                    }

                    const Channel = Message.guild?.channels.cache.get(ClientConfig?.MessageLogs?.deleted?.channelId || "") as TextChannel
                    Channel.send({embeds: [DeleteEmbed]}).catch(e => {
                        if (e) return
                    })
                })
            }
        }
    })
}