import {EmbedBuilder, Message, OmitPartialGroupDMChannel, TextChannel} from "discord.js"
import {Console} from "../Index"
import {UserSchema} from "../database/UserSchemas"
import {ConfigSchema} from "../database/ConfigSchema";
import {TicketSchema} from "../database/TicketSchema";

export default async function XpHandler(Message: OmitPartialGroupDMChannel<Message<boolean>>) {

    function PickXP(MinimalXP: number, MaximalXP: number) {
        return Math.floor(Math.random() * (MaximalXP - MinimalXP - 1)) + MinimalXP
    }

    try {
        const ClientConfig = await ConfigSchema.findOne();
        if (!ClientConfig) {
            Console.logError(`[XpHandler] Konfigurace nenalezena`);
            return;
        }

        const LevelingConfig = ClientConfig.Leveling
        const Ticket = await TicketSchema.findOne({ channelId: Message.channel.id })

        // je to ticket, budeme ignorovat
        if(Ticket?.channelId) {
            return
        }

        let User = await UserSchema.findOne({userId: Message.author.id})

        if (User && LevelingConfig?.isEnabled) {
            const XP = PickXP(LevelingConfig?.xpDrops?.minimalXpDrops || 5, LevelingConfig?.xpDrops?.maximalXpDrops || 10)
            const UserLevel = Number(User.leveling?.level || 0)
            const XPNeeded = UserLevel > 10 ? UserLevel * Number(LevelingConfig?.xpDrops?.requiredXpLargeAmount || 100) : Number(User.leveling?.level || 1) * Number(LevelingConfig?.xpDrops?.requiredXpSmallAmount || 50)
            const StackRoles = LevelingConfig?.stackRoles || false
            const LevelRoles = LevelingConfig?.levelUpRoles ? LevelingConfig?.levelUpRoles.length > 0 ? LevelingConfig?.levelUpRoles : [] : []
            const LevelRolesMapped = LevelRoles.map((Role) => ({ roleId: Role.roleId, level: Role.level }))
            const UserXP = Number(User.leveling?.xp || 0)

            // pokud XP <= 0 nebo XP == NaN
            if (isNaN(XP) || XP <= 0) {
                Console.logError(`[MessageCreate -> xpHandler()] Leveling potřebuje být překonfigurován!`)
                return
            }

            // pricteme nove xp uzivateli do DB
            const NewXP = UserXP ? UserXP + XP : XP
            await UserSchema.findOneAndUpdate({userId: Message.author.id}, {"leveling.xp": NewXP})
            const XpNeeded = UserLevel === 0 ? 70 : UserLevel * XPNeeded

            if (NewXP >= XpNeeded) {
                const NewLevel = UserLevel + 1
                await UserSchema.findOneAndUpdate({userId: Message.author.id}, {"leveling.level": NewLevel,"leveling.xp": 0})

                if (LevelRoles.length > 0) {
                    for (const LevelRole of LevelRolesMapped) {
                        // @ts-ignore
                        if (NewLevel >= LevelRole?.level && LevelRole?.roleId) {
                            const Role = Message.guild?.roles.cache.get(LevelRole?.roleId)

                            if (Role) {
                                await Message.member?.roles.add(Role)

                                if (!StackRoles) {
                                    for (const otherLevelRole of LevelRoles) {
                                        // @ts-ignore
                                        if (NewLevel > otherLevelRole?.level && otherLevelRole.roleId) {
                                            const oldRole = Message.guild?.roles.cache.get(otherLevelRole.roleId)

                                            if (oldRole) {
                                                await Message.member?.roles.remove(oldRole)
                                            }
                                        }
                                    }
                                }
                            }
                        }
                    }
                }

                function replacePlaceholders(message: string) {
                    const replacements: { [key: string]: any } = {
                        "{CurrentGuildName}" : Message.guild?.name,
                        "{CurrentGuildId}" : Message.guild?.id,
                        "{CurrentGuildMemberCount}" : Message.guild?.memberCount,
                        "{CurrentGuildIconUrl}" : Message.guild?.iconURL({ forceStatic: true, extension: "webp" }) || null,
                        "{CurrentGuildOwnerMention}" : `<@${Message.guild?.ownerId}>`,
                        "{CurrentGuildOwnerId}" : Message.guild?.ownerId,
                        "{LevelUpMemberMention}" : `<@${Message.author.id}>`,
                        "{LevelUpMemberId}" : Message.author.id,
                        "{LevelUpMemberIcon}" : Message.author.displayAvatarURL({forceStatic: false}),
                        "{LevelUpMemberUsername}" : Message.author.username,
                        "{LevelUpMemberDisplayName}" : Message.author.displayName,
                        "{NewLevel}" : NewLevel,
                        "{OldLevel}" : UserLevel,
                        "{NewXP}" : NewXP,
                        "{OldXP}" : UserXP,
                        "{AddedXP}" : XP,
                        "{NeededXP}" : XpNeeded
                    }

                    return message.replace(/{(.*?)}/g, (match) => {
                        return replacements[match] || match;
                    });
                }

                if (LevelingConfig?.sendLevelUpMessage && LevelingConfig.levelUpMessage && LevelingConfig.channelId) {
                    const Channel = Message.guild?.channels.cache.get(LevelingConfig.channelId) as TextChannel

                    if(LevelingConfig?.levelUpMessage?.classic?.send) {
                        await Channel?.send({ content: `<@${Message.author.id}> ${LevelingConfig?.levelUpMessage?.classic?.content || ""}` })
                    } else {
                        if(LevelingConfig?.levelUpMessage?.embed?.send) {
                            let LevelUpEmbed = new EmbedBuilder()
                                .setTitle(LevelingConfig?.levelUpMessage?.embed?.title || null)
                                .setDescription(replacePlaceholders(LevelingConfig?.levelUpMessage?.embed?.description || "") || null)
                                .setColor(`#${LevelingConfig?.levelUpMessage?.embed?.color || "000000"}`)
                                .setFooter({
                                    iconURL: replacePlaceholders(LevelingConfig?.levelUpMessage?.embed?.footer?.iconUrl || "") || undefined,
                                    text: replacePlaceholders(LevelingConfig?.levelUpMessage?.embed?.footer?.text || "")
                                })

                            if(LevelingConfig?.levelUpMessage?.embed.timestamp) {
                                LevelUpEmbed.setTimestamp()
                            }

                            await Channel?.send({embeds: [LevelUpEmbed], content: `<@${Message.author.id}>`})
                        }
                    }
                }
            }
        }
    } catch
        (e) {
        if (e) {
            Console.logError(`${e}`)
        }
    }
}