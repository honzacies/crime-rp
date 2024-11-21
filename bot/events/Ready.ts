import { ActivityType, TextChannel, VoiceChannel } from "discord.js"
import { Console, Discord } from "../Index"
import { UpdateCurrentCount } from "../utils/Counting"
import SetupVoicePlayer from "../utils/VoicePlayer"
import LoadGuildsInviteManager from "../utils/InviteManager"
import LoadCommands from "../utils/CommandLoader"
import {ConfigSchema} from "../database/ConfigSchema";
import ServerStats from "../utils/ServerStats";
import AutoNameday from "../utils/AutoNameday";

const UseVoicePlayer = false

export default () => {
    Console.logDebug(`[Event] Ready event byl načten`)
    Discord.on("ready", async () => {
        const ClientConfig = await ConfigSchema.findOne()

        if(ClientConfig) {
            if(ClientConfig?.Counting?.isEnabled) {
                if(ClientConfig?.Counting?.channelId) {
                    // Načteme si předchozí data countingu
                    const CountingChannel = Discord.channels.cache.get(ClientConfig?.Counting?.channelId) as TextChannel
                    if (CountingChannel) {
                        await UpdateCurrentCount(CountingChannel)
                    }
                } else {
                    Console.logError(`[Ready -> Counting] Nebyl nalezen channelId`)
                }
            }

            if(ClientConfig?.VoicePlayer?.isEnabled) {
                if(ClientConfig?.VoicePlayer?.joinChannelId) {
                    const VoiceChannel = Discord.channels.cache.get(ClientConfig?.VoicePlayer?.joinChannelId) as VoiceChannel

                    if(VoiceChannel) {
                        await SetupVoicePlayer(VoiceChannel)
                    }
                } else {
                    Console.logError(`[Ready -> VoicePlayer] Nebyl nalezen joinChannelId`)
                }
            }

            if(ClientConfig?.ServerStats?.isEnabled) {
                await ServerStats()
            }

            if(ClientConfig?.AutoNameday?.isEnabled) {
                await AutoNameday()
            }
        }

        Discord.user?.setActivity({ type: ActivityType.Playing, name: `Crime RolePlay` })

        // Načítáme commandy do paměti
        await LoadCommands()

        // Načítáme invity do paměti
        await LoadGuildsInviteManager()
    })
}