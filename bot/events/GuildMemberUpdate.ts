import { TextChannel } from "discord.js"
import { Console, Discord } from "../Index"
import BoostHandler from "../utils/BoostHandler"

const BoostChannelId = "1284152416752763062"

export default () => {
    Console.logDebug(`[Event] GuildMemberUpdate event byl načten`)
    
    Discord.on("guildMemberUpdate", async (OldMember, NewMember) => {
        const BoostChannel = NewMember.guild.channels.cache.get(BoostChannelId) as TextChannel

        // Pokud existuje BoostChannel
        if(BoostChannel) {
            await BoostHandler(OldMember, NewMember, BoostChannel)
        } else {
            Console.logError(`Je třeba změnit ID boost channelu!`)
        }
    })
}