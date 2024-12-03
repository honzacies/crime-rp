import {
    AudioPlayerStatus,
    createAudioPlayer,
    createAudioResource,
    DiscordGatewayAdapterCreator,
    joinVoiceChannel,
    VoiceConnection,
    VoiceConnectionStatus
} from "@discordjs/voice";
import { VoiceChannel } from "discord.js";
import { Console, Discord } from "../Index";
import path from "path"

export default async function SetupVoicePlayer(Channel: VoiceChannel) {
    const VoiceConnection = joinVoiceChannel({
        channelId: Channel.id,
        guildId: Channel.guildId,
        adapterCreator: Channel.guild.voiceAdapterCreator as DiscordGatewayAdapterCreator
    })

    VoiceConnection.on(VoiceConnectionStatus.Ready, () => {
        Console.logDebug(`[VoicePlayer] Připojen do "${Channel.name}" [${Channel.id}]`)

        PlayRequestedFile(VoiceConnection)
    })

    VoiceConnection.on("error", (Error) => {
        Console.logDebug(`[VoicePlayer] Nepodařilo se mi připojit: ${Error.message}`)
    })

    Discord.on("voiceStateUpdate", (OldState, NewState) => {
        if(NewState.guild) {
            if(OldState.channel && NewState.channel) {
                if(OldState.channelId !== NewState.channelId) {
                    Console.logDebug(`Přesunut z ${OldState.channelId} do ${NewState.channelId}`)
                }
            }

            if(NewState.member?.voice.channel) {
                if(NewState.member.voice.channelId === NewState.guild.members.me?.voice.channelId) {
                    Console.logDebug(`${NewState.member.user.username} [${NewState.member.id}] se připojil`)
                }
            }
        }
    })
}

async function PlayRequestedFile(VoiceConnection: VoiceConnection) {
    const AudioPlayer = createAudioPlayer()
    const AudioResource = createAudioResource(path.join(__dirname, "..", 'audio', 'voice.mp3'))

    AudioPlayer.play(AudioResource)
    VoiceConnection.subscribe(AudioPlayer)

    AudioPlayer.on(AudioPlayerStatus.Idle, () => {
        AudioPlayer.play(createAudioResource(path.join(__dirname, "..", 'audio', 'voice.mp3')))
    })
}