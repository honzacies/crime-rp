import {ConfigSchema} from "../database/ConfigSchema";
import {Console, Discord} from "../Index";
import {TextChannel} from "discord.js";

export default async function ServerStats() {
    const ClientConfig = await ConfigSchema.findOne();

    if(!ClientConfig) {
        Console.logError(`[ServerStats] Konfigurace nenalezena`);
        return;
    }

    const RolesConfig = ClientConfig?.Roles
    const ServerStatsConfig = ClientConfig?.ServerStats

    if(ServerStatsConfig && ServerStatsConfig?.isEnabled && RolesConfig) {
        const ServerStatsChannels = ServerStatsConfig?.channels

        if(ServerStatsChannels.length > 0) {
            const ServerStatsChannelsList = [...ServerStatsChannels]

            for (const ServerStatsChannel of ServerStatsChannelsList) {
                const GuildServerStatsChannel = Discord.channels.cache.get(ServerStatsChannel.channelId || "") as TextChannel
                const WhitelistRole = GuildServerStatsChannel.guild.roles.cache.get(RolesConfig.whitelistedRoleId)

                function replacePlaceholders(message: string) {
                    const replacements: { [key: string]: any } = {
                        "{CurrentGuildName}" : GuildServerStatsChannel.guild.name,
                        "{CurrentGuildId}" : GuildServerStatsChannel.guild.id,
                        "{CurrentGuildAllCount}" : GuildServerStatsChannel.guild.memberCount,
                        "{CurrentGuildMemberCount}" : GuildServerStatsChannel.guild.members.cache.filter(member => !member.user.bot).size,
                        "{CurrentGuildBoostCount}" : GuildServerStatsChannel.guild.premiumSubscriptionCount,
                        "{CurrentGuildBotCount}" : GuildServerStatsChannel.guild.members.cache.filter(member => member.user.bot).size,
                        "{CurrentGuildIconUrl}" : GuildServerStatsChannel.guild.iconURL({ forceStatic: true, extension: "webp" }) || null,
                        "{CurrentGuildOwnerMention}" : `<@${GuildServerStatsChannel.guild.ownerId}>`,
                        "{CurrentGuildOwnerId}" : GuildServerStatsChannel.guild.ownerId,
                        "{WhitelistedRoleName}" : `<@${WhitelistRole?.id}>`,
                        "{WhitelistedRoleId}" : WhitelistRole?.id,
                        "{WhitelistedRoleMemberCount}" : WhitelistRole?.members.size,
                    }

                    return message.replace(/{(.*?)}/g, (match) => {
                        return replacements[match] || match;
                    });
                }

                if(GuildServerStatsChannel) {
                    const ChannelName = ServerStatsChannel.channelName

                    GuildServerStatsChannel.setName(replacePlaceholders(ChannelName || ""), "Server Stats").catch(e => { if(e) return })
                } else {
                    return Console.logError(`[ServerStats] Kanál nenalezen: ${ServerStatsChannel.channelId}`);
                }
            }
        }
    }
}