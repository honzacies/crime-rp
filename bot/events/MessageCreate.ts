import { ChannelType } from "discord.js"
import { Console, Discord } from "../Index"

import AntiSpam from "../utils/AntiSpam"
import AntiGhostPing from "../utils/AntiGhostPing"
import XpHandler from "../utils/XPHandler"
import CrimeRolePlay from "../utils/CrimeRoleplay"
import Counting from "../utils/Counting"
import { UserSchema } from "../database/UserSchemas"
import AntiLink from "../utils/AntiLink"
import {ConfigSchema} from "../database/ConfigSchema";

export default () => {
    Console.logDebug(`[Event] MessageCreate event byl načten`)
    Discord.on("messageCreate", async (Message) => {
        const ClientConfig = await ConfigSchema.findOne();

        if(!ClientConfig) {
            Console.logError(`[MessageCreate] Konfigurace nenalezena`);
            return;
        }

        if (Message.author.bot) return

        if (Message.channel.type !== ChannelType.GuildText) {
            return Console.logDebug(`[MessageCreate] Zpráva ignorována, protože není na serveru`)
        }

        // Counting
        if (Message.channel.id === ClientConfig?.Counting?.channelId) {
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
            // TODO: Anti Staff ping
            // const MentionedRoles = [...Message.mentions.roles.values()]
            // const Role = Message.guild?.roles.cache.get(ProtectedRole)
            //
            // if (Role) {
            //     if (MentionedRoles.some(MentionedRole => MentionedRole.id === Role.id)) {
            //         Message.delete().catch(e => { if (e) return })
            //         Message.channel.send(`<@${Message.author.id}>, není třeba pingovat staff team!`).catch(e => { if (e) return })
            //         return
            //     }
            // } else {
            //     Console.logError(`Chráněná role s ID ${ProtectedRole} neexistuje!`)
            // }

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