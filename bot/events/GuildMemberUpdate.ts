import {EmbedBuilder, TextChannel} from "discord.js"
import { Console, Discord } from "../Index"
import BoostHandler from "../utils/BoostHandler"
import ServerStats from "../utils/ServerStats";
import {ConfigSchema} from "../database/ConfigSchema";

export default () => {
    Console.logDebug(`[Event] GuildMemberUpdate event byl načten`)
    
    Discord.on("guildMemberUpdate", async (OldMember, NewMember) => {
        const ClientConfig = await ConfigSchema.findOne()
        const BoostChannel = NewMember.guild.channels.cache.get(ClientConfig?.BoostHandler?.boostChannelId || "") as TextChannel

        // Pokud si nekdo pouze zmenil prezdivku
        if(OldMember.nickname !== NewMember.nickname) {
            let NicknameChangedEmbed = new EmbedBuilder()
                .setTitle("")
            return
        }


        // Pokud existuje BoostChannel
        if(BoostChannel) {
            await BoostHandler(OldMember, NewMember)
        } else {
            Console.logError(`Je třeba změnit ID boost channelu!`)
        }

        if(ClientConfig?.ServerStats?.isEnabled) {
            await ServerStats()
        }
    })
}