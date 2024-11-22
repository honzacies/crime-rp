import {EmbedBuilder, GuildMember, PartialGuildMember, TextChannel} from "discord.js";
import {ConfigSchema} from "../database/ConfigSchema";

export default async function BoostHandler(OldMember: GuildMember | PartialGuildMember, NewMember: GuildMember) {
    const OldBoostStatus = OldMember.premiumSince
    const NewBoostStatus = NewMember.premiumSince

    const ClientConfig = await ConfigSchema.findOne();

    if (!ClientConfig) {
        console.log(`[BoostHandler] Konfigurace nenalezena`);
        return
    }

    const BoostHandlerConfig = ClientConfig?.BoostHandler
    const BoosterRole = NewMember.guild.roles.cache.get(BoostHandlerConfig?.boostRoleId || "")

    const BoostChannel = NewMember.guild.channels.cache.get(BoostHandlerConfig?.boostChannelId || "") as TextChannel
    const BoostRemovedChannel = NewMember.guild.channels.cache.get(BoostHandlerConfig?.boostRemovedChannelId || "") as TextChannel

    function replacePlaceholders(message: string) {
        const replacements: { [key: string]: any } = {
            "{CurrentGuildName}": NewMember.guild.name,
            "{CurrentGuildId}": NewMember.guild.id,
            "{CurrentGuildMemberCount}": NewMember.guild.memberCount,
            "{CurrentGuildIconUrl}": NewMember.guild.iconURL({forceStatic: true, extension: "webp"}) || null,
            "{CurrentGuildOwnerMention}": `<@${NewMember.guild.ownerId}>`,
            "{CurrentGuildOwnerId}": NewMember.guild.ownerId,
            "{MemberMention}": `<@${NewMember.user.id}>`,
            "{MemberId}": NewMember.user.id,
            "{MemberUsername}": NewMember.user.username,
            "{MemberDisplayName}": NewMember.displayName,
            "{BoosterRoleMention}": `<@&${BoosterRole?.id}>`,
            "{BoosterRoleName}": BoosterRole?.name,
            "{OldBoostCount}": OldMember.guild.premiumSubscriptionCount,
            "{NewBoostCount}": NewMember.guild.premiumSubscriptionCount,
            "{MemberNickName}": NewMember.nickname,
        }

        return message.replace(/{(.*?)}/g, (match) => {
            return replacements[match] || match;
        });
    }

    // Pokud NewBoostStatus existuje, mame boost
    if (!OldBoostStatus && NewBoostStatus) {
        if (BoostHandlerConfig?.sendNewBoostMessage) {
            const EmbedColor = BoostHandlerConfig?.boostAddedMessage?.embed?.color || "000000"

            let BoostAddedEmbed = new EmbedBuilder()
                .setTitle("Nový Boost")
                .setDescription(replacePlaceholders(BoostHandlerConfig?.boostAddedMessage?.embed?.description || ""))
                .setColor(`#${EmbedColor}`)
                .setFooter({
                    text: replacePlaceholders(BoostHandlerConfig?.boostAddedMessage?.embed?.footer?.text || ""),
                    iconURL: replacePlaceholders(BoostHandlerConfig?.boostAddedMessage?.embed?.footer?.iconUrl || "")
                });

            if (BoostHandlerConfig?.boostAddedMessage?.embed?.timestamp) {
                BoostAddedEmbed.setTimestamp()
            }

            if (BoostChannel) {
                await BoostChannel.send({embeds: [BoostAddedEmbed], content: `<@${NewMember.id}>`})
            }
        }

        if (BoostHandlerConfig?.handleNewBoosts && BoosterRole) {
            NewMember.roles.add(BoosterRole).catch((e) => {
                if (e) return
            })
        }
    }

    // Pokud NewBoostStatus neexistuje, nemame boost
    if (OldBoostStatus && !NewBoostStatus) {
        if (BoostHandlerConfig?.sendRemovedBoostMessage) {
            let BoostRemovedEmbed = new EmbedBuilder()
                .setTitle("Odebraný Boost")
                .setDescription(`**${NewMember.nickname ? NewMember.nickname : NewMember.user.displayName}** odebral boost!`)
                .setColor('#ff73fa')
                .setFooter({text: 'Crime RolePlay', iconURL: `${NewMember.guild.iconURL({forceStatic: false})}`});

            if (BoostHandlerConfig?.boostRemovedMessage?.embed?.timestamp) {
                BoostRemovedEmbed.setTimestamp()
            }

            if (BoostRemovedChannel) {
                await BoostRemovedChannel.send({embeds: [BoostRemovedEmbed], content: `<@${NewMember.id}>`})
            }
        }

        if (BoostHandlerConfig?.handleRemovedBoosts && BoosterRole) {
            NewMember.roles.remove(BoosterRole).catch((e) => {
                if (e) return
            })
        }
    }
}