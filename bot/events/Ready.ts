import { ActivityType, TextChannel, VoiceChannel } from "discord.js"
import { Console, Discord } from "../Index"
import { UpdateCurrentCount } from "../utils/Counting"
import SetupVoicePlayer from "../utils/VoicePlayer"
import LoadGuildsInviteManager from "../utils/InviteManager"
import LoadCommands from "../utils/CommandLoader"

const CountingChannelId = "1291769098338042012"
const UseVoicePlayer = false

export default () => {
    Console.logDebug(`[Event] Ready event byl načten`)
    Discord.on("ready", async () => {
        Discord.user?.setActivity({ type: ActivityType.Playing, name: `Crime RolePlay` })

        // Načítáme commandy do paměti
        await LoadCommands()

        // Načítáme invity do paměti
        await LoadGuildsInviteManager()

        // Připojujeme se do voicu
        if (UseVoicePlayer) {
            const VoiceChannel = Discord.channels.cache.get("1288505345857163370") as VoiceChannel
            
            if(VoiceChannel) {
                await SetupVoicePlayer(VoiceChannel)
            }
        }

        // Načteme si předchozí data countingu
        const CountingChannel = Discord.channels.cache.get(CountingChannelId) as TextChannel
        if (CountingChannel) {
            await UpdateCurrentCount(CountingChannel)
        }
    })
}