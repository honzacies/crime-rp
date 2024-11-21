import { EmbedBuilder, TextChannel, User, GuildMember } from "discord.js";
import { Console, Discord, Config } from "../Index";
import {ConfigSchema} from "../database/ConfigSchema";

export default () => {
    Console.logDebug("[Event] GuildMemberAdd event byl načten");

    Discord.on("guildMemberAdd", async (GuildMember: GuildMember) => {
        function replacePlaceholders(message: string) {
            const replacements: { [key: string]: any } = {
                "{CurrentGuildName}" : GuildMember.guild.name,
                "{CurrentGuildId}" : GuildMember.guild.id,
                "{CurrentGuildMemberCount}" : GuildMember.guild.memberCount,
                "{CurrentGuildIconUrl}" : GuildMember.guild.iconURL({ forceStatic: true, extension: "webp" }) || null,
                "{CurrentGuildOwnerMention}" : `<@${GuildMember.guild.ownerId}>`,
                "{CurrentGuildOwnerId}" : GuildMember.guild.ownerId,
                "{NewMemberMention}" : `<@${GuildMember.user.id}>`,
                "{NewMemberId}" : GuildMember.user.id,
                "{NewMemberUsername}" : GuildMember.user.username,
                "{NewMemberDisplayName}" : GuildMember.displayName,
            }

            return message.replace(/{(.*?)}/g, (match) => {
                return replacements[match] || match;
            });
        }

        const ClientConfig = await ConfigSchema.findOne()

        if(!ClientConfig) {
            Console.logError("[GuildMemberAdd] Nenalezena konfigurace");
            return
        }

        const WelcomerConfig = ClientConfig?.Welcomer

        // @ts-ignore
        if(ClientConfig && WelcomerConfig.isEnabled === true) {
            const WelcomeChannel = GuildMember.guild.channels.cache.get(WelcomerConfig?.welcomeMessageChannel || "") as TextChannel;

            if (!WelcomeChannel) {
                Console.logError("[GuildMemberAdd] Welcome kanál nenalezen");
            }

            const NewInvites = await GuildMember.guild.invites.fetch();

            const FoundInvites = NewInvites.map(Invite => ({
                uses: Invite.uses ? Invite.uses : 0,
                code: Invite.code,
                inviter: Invite.inviter
            }))

            const UsedInvite = FoundInvites.filter(Invite => {
                return Invite.uses > Number(NewInvites.get(Invite.code)?.uses || 0)
            })

            if(WelcomerConfig?.addRoleToMember) {
                if(WelcomerConfig?.addRoleId) {
                    const RoleToAdd = GuildMember.guild.roles.cache.get(WelcomerConfig?.addRoleId);
                    if(RoleToAdd) {
                        await GuildMember.roles.add(RoleToAdd, `Welcomer`).catch((e) => { if(e) return })
                    } else {
                        Console.logError(`[GuildMemberAdd] Role s ID ${WelcomerConfig?.addRoleId} nenalezena!`)
                    }
                } else {
                    Console.logError(`[GuildMemberAdd] Chybí addRoleId`)
                }
            }

            if(ClientConfig?.Welcomer?.sendWelcomeMessage) {
                if(ClientConfig?.Welcomer?.joinMessage?.classic?.send === true) {
                    if(WelcomeChannel) {
                        await WelcomeChannel.send({ content: replacePlaceholders(ClientConfig?.Welcomer?.joinMessage?.classic?.content || "") })
                    }
                } else {
                    const WelcomeEmbed = new EmbedBuilder()
                        .setTitle(replacePlaceholders(WelcomerConfig?.joinMessage?.embed?.title || ""))
                        .setDescription(replacePlaceholders(WelcomerConfig?.joinMessage?.embed?.description || ""))
                        .setColor(`#${WelcomerConfig?.joinMessage?.embed?.color}`)
                        .setFooter({ text: replacePlaceholders(WelcomerConfig?.joinMessage?.embed?.footer?.text || ""), iconURL: replacePlaceholders(`${WelcomerConfig?.joinMessage?.embed?.footer?.iconUrl}`) || undefined })

                    if(WelcomerConfig?.joinMessage?.embed?.timestamp === true) {
                        WelcomeEmbed.setTimestamp()
                    }

                    if (GuildMember.user.bannerURL({ forceStatic: false })) WelcomeEmbed.setImage(GuildMember.user.bannerURL({ forceStatic: false }) || null)
                    if (GuildMember.user.displayAvatarURL({ forceStatic: false })) WelcomeEmbed.setThumbnail(GuildMember.user.displayAvatarURL({ forceStatic: false }) || null)

                    if(WelcomeChannel) {
                        await WelcomeChannel.send({embeds: [WelcomeEmbed], content: `<@${GuildMember.user.id}>`})
                    }
                }
            }
        }
    });
};

interface Invite {
    uses: number;
    code: string,
    inviter: User | null
}