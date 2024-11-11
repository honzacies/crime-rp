import * as Discord from "discord.js"
import { Console } from "../Index"

interface GhostPing {
    time: Date,
    message: string,
    channelId: string,
    userId: string,
    ghostPingId: string
}

interface AntiSpamMessage {
    id: string,
    content: string
}

export interface AntiSpamInfo {
    userId: string,
    lastMessage: string,
    firstMessageId: string,
    nextMessages: AntiSpamMessage[]
    flagCount: number,
    recentlySent: number,
    time: number
}

interface Command {
    SlashCommandBuilder: Discord.SlashCommandBuilder,
    Category: string,
    Callback: (interaction: Discord.ChatInputCommandInteraction) => Promise<void>
}

type CommandsMap = Map<string, Command>
type InviteMap = Map<string, Discord.Collection<string, Discord.Invite>>
type UserID = string
type GhostPingArray = GhostPing[]
type GhostPingMap = Map<UserID, GhostPingArray>
type AntiSpamMap = Map<UserID, AntiSpamInfo>

export default class Client extends Discord.Client {
    public Commands: CommandsMap
    public Invites: InviteMap
    public GhostPings: GhostPingMap
    public AntiSpam: AntiSpamMap
    
    constructor() {
        super({
            intents: [
                Discord.GatewayIntentBits.Guilds,
                Discord.GatewayIntentBits.GuildMembers,
                Discord.GatewayIntentBits.GuildModeration,
                Discord.GatewayIntentBits.GuildMessages,
                Discord.GatewayIntentBits.GuildMessageReactions,
                Discord.GatewayIntentBits.GuildEmojisAndStickers,
                Discord.GatewayIntentBits.GuildIntegrations,
                Discord.GatewayIntentBits.GuildWebhooks,
                Discord.GatewayIntentBits.GuildInvites,
                Discord.GatewayIntentBits.GuildVoiceStates,
                Discord.GatewayIntentBits.GuildPresences,
                Discord.GatewayIntentBits.GuildMessages,
                Discord.GatewayIntentBits.GuildMessageReactions,
                Discord.GatewayIntentBits.GuildMessageTyping,
                Discord.GatewayIntentBits.DirectMessages,
                Discord.GatewayIntentBits.DirectMessageReactions,
                Discord.GatewayIntentBits.DirectMessageTyping,
                Discord.GatewayIntentBits.MessageContent
            ]
        })

        this.Commands = new Map()
        this.Invites = new Map()
        this.GhostPings = new Map()
        this.AntiSpam = new Map()
    }

    connect(ClientToken: string) {
        return new Promise((Resolve, Reject) => {
            Console.logMessage(`Přihlašuji se na Discord...`)
            this.login(ClientToken)
                .then(() => {
                    Resolve(this)
                })
                .catch(e => {
                    if (e) {
                        Console.logError(`Chyba při přihlašování na Discord: ${e}`)
                        Reject(e)
                    }
                })
        })
    }
}