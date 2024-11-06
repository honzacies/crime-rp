import { EmbedBuilder, Message, OmitPartialGroupDMChannel, TextChannel } from "discord.js"
import { Console } from "../Index"
import { UserSchema } from "../database/UserSchemas"

export default async function XpHandler(Message: OmitPartialGroupDMChannel<Message<boolean>>) {
    function PickXP(MinimalXP: number, MaximalXP: number) {
        return Math.floor(Math.random() * (MaximalXP - MinimalXP - 1)) + MinimalXP
    }

    try {
        let User = await UserSchema.findOne({ userId: Message.author.id })

        if (User) {
            const XP = PickXP(5, 10)
            const XPNeeded = 50
            const UserLevel = User.leveling?.level || 0
            const StackRoles = false
            const LevelRoles = [
                { level: 1, roleId: "1284267389919301795" },
                { level: 5, roleId: "1284267447318352013" },
                { level: 10, roleId: "1284267884713082920" },
                { level: 15, roleId: "1284267886025773149" },
                { level: 20, roleId: "1284267886650593401" },
                { level: 25, roleId: "1284267887560884314" },
                { level: 30, roleId: "1284267887988703425" }
            ]
            const ChannelId = "1284265352439660607"

            // pokud XP <= 0 nebo XP == NaN
            if (isNaN(XP) || XP <= 0) {
                Console.logError(`[MessageCreate -> xpHandler()] Leveling potřebuje být překonfigurován!`)
                return
            }

            // pricteme nove xp uzivateli do DB
            const newXP = User.leveling?.xp ? User.leveling.xp + XP : XP
            await UserSchema.findOneAndUpdate({ userId: Message.author.id }, { "leveling.xp" : newXP })
            const xpNeeded = UserLevel === 0 ? 70 : UserLevel * XPNeeded

            Console.logDebug(`[MessageCreate -> xpHandler()] Old XP: ${User.leveling?.xp}, New XP: ${newXP}, XP Needed: ${xpNeeded}`)

            if (newXP >= xpNeeded) {
                const NewLevel = UserLevel + 1
                await UserSchema.findOneAndUpdate({ userId: Message.author.id }, { "leveling.level": NewLevel })

                for (const LevelRole of LevelRoles) {
                    if (NewLevel >= LevelRole.level && LevelRole.roleId) {
                        const Role = Message.guild?.roles.cache.get(LevelRole.roleId)

                        if (Role) {
                            await Message.member?.roles.add(Role)

                            if (!StackRoles) {
                                for (const otherLevelRole of LevelRoles) {
                                    if (NewLevel > otherLevelRole.level && otherLevelRole.roleId) {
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

                if (ChannelId) {
                    const Channel = Message.guild?.channels.cache.get(ChannelId) as TextChannel

                    let LevelUpEmbed = new EmbedBuilder()
                        .setTitle(":tada: Level Up")
                        .setDescription([
                            `Gratuluji <@${Message.author.id}> k dosažení levelu ${NewLevel}.`
                        ].join("\n"))
                        .setColor("Gold")
                        .setTimestamp()
                        .setFooter({ iconURL: Message.author.displayAvatarURL({ forceStatic: false }), text: `@${Message.author.username} [${Message.author.id}]` })
                    await Channel?.send({embeds: [LevelUpEmbed], content: `<@${Message.author.id}>`})
                }
            }
        }
    } catch (e) {
        if (e) {
            Console.logError(`${e}`)
        }
    }
}