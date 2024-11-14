import { ChannelType } from "discord.js"
import { Console, Discord } from "../Index"

import AntiSpam from "../utils/AntiSpam"
import AntiGhostPing from "../utils/AntiGhostPing"
import XpHandler from "../utils/XPHandler"
import CrimeRolePlay from "../utils/CrimeRoleplay"
import Counting from "../utils/Counting"
import { UserSchema } from "../database/UserSchemas"
import AntiLink from "../utils/AntiLink"

let CountingCurrentCount = 1
let CountingLastUserId = ""

const CountingChannelId = "1291769098338042012"
const ProtectedRole = "1291769168550563901"

export default () => {
    Console.logDebug(`[Event] MessageCreate event byl načten`)
    Discord.on("messageCreate", async (Message) => {
        if (Message.author.bot) return

        if (Message.channel.type !== ChannelType.GuildText) {
            return Console.logDebug(`[MessageCreate] Zpráva ignorována, protože není na serveru`)
        }

        // Counting
        if (Message.channel.id === CountingChannelId) {
            await Counting(Message)
        }

        if (!Message.author.bot) {
            const ExistsInDatabase = await UserSchema.findOne({ userId: Message.author.id })
            if (!ExistsInDatabase) {
                const user = await UserSchema.create({
                    userId: Message.author.id,
                    guildId: Message.guild?.id,
                })

                await user.save()
            }
        }

        // Anti-Link
        if(Message.content.includes("https://") || Message.content.includes("http://")) {
            await AntiLink(Message)
        }

        // Anti-Ghost ping
        if (Message.mentions.users.size > 0) {
            // Anti Staff ping
            const MentionedRoles = [...Message.mentions.roles.values()]
            const Role = Message.guild?.roles.cache.get(ProtectedRole)

            if (Role) {
                if (MentionedRoles.some(MentionedRole => MentionedRole.id === Role.id)) {
                    Message.delete().catch(e => { if (e) return })
                    Message.channel.send(`<@${Message.author.id}>, není třeba pingovat staff team!`).catch(e => { if (e) return })
                    return
                }
            } else {
                Console.logError(`Chráněná role s ID ${ProtectedRole} neexistuje!`)
            }

            await AntiGhostPing(Message)
        }

        // Crime RolePlay auto reaction
        Console.logDebug(`[MessageCreate] CrimeRoleplay() vyvolán`)
        await CrimeRolePlay(Message)

        // Anti-Spam
        Console.logDebug(`[MessageCreate] AntiSpam() vyvolán`)
        await AntiSpam(Message)

        // XP Handler (pokud zprava neni pryc)
        Message.fetch().then((MessageValue) => {
            XpHandler(MessageValue)
        }).catch(e => {
            if (e) return
        })
    })
}

export function UpdateCounting(CurrentCount: number, LastUserId: string) {
    CountingCurrentCount = CurrentCount
    CountingLastUserId = LastUserId
}

export function GetLastCountingStats() {
    return {
        CountingChannelId: CountingChannelId,
        CountingCurrentCount: CountingCurrentCount,
        CountingLastUserId: CountingLastUserId
    }
}