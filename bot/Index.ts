import Client from "./classes/Client";
import Mongo from "./classes/Mongo";
import Console from "./classes/Console";
import InviteCreate from "./events/InviteCreate";
import InviteDelete from "./events/InviteDelete";
import Ready from "./events/Ready";
import Config from "./json/Config.json"
import InteractionCreate from "./events/InteractionCreate";
import MessageCreate from "./events/MessageCreate";
import MessageDelete from "./events/MessageDelete";
import MessageUpdate from "./events/MessageUpdate";
import Debug from "./events/Debug";
import Error from "./events/Error";
import GuildMemberAdd from "./events/GuildMemberAdd";
import { ExpressServer } from "./api/classes/Server";
import RequestAuthorizeDiscordLink from "./api/routes/RequestAuthorizeDiscordLink";
import RequestHandleDiscordLink from "./api/routes/RequestHandleDiscordLink";
import RequestUserData from "./api/routes/RequestUserData";
import RequestAuthorizeSteamLink from "./api/routes/RequestAuthorizeSteamLink";
import RequestHandleSteamLink from "./api/routes/RequestHandleSteamAuth";
import RequestMyProfile from "./api/routes/RequestMyProfile";
import SQL from "./api/classes/SQL";
import RequestSession from "./api/routes/RequestSession";
import ValidateSession from "./api/routes/ValidateSession";
import RequestClientData from "./api/routes/RequestClientData";
import RequestConfigurations from "./api/routes/RequestConfigurations";
import GuildMemberUpdate from "./events/GuildMemberUpdate";
import GithubWebhook from "./api/routes/GithubWebhook";
import IntroduceMyself from "./api/routes/IntroduceMyself";

const Discord = new Client()
const Logger = new Console()
const MongoDB = new Mongo()
const MySQL = new SQL()
const Server = ExpressServer

// Spouštíme server
const Srv = Server.listen(Config.ClientInfo.ExpressPort, async () => {
    // @ts-ignore
    const { address, port } = Srv.address();
    const ipAddress = address === '::' ? 'localhost' : address
    // Přidáváme API routes
    Logger.logMessage(`[ExpressServer] Připraven na ${ipAddress}:${port}!`)
    if(Config.ClientInfo.GithubWebhook.IsEnabled) {
        await GithubWebhook()
    }
    await IntroduceMyself()
    await RequestAuthorizeDiscordLink()
    await RequestAuthorizeSteamLink()
    await RequestClientData()
    await RequestConfigurations()
    await RequestHandleDiscordLink()
    await RequestHandleSteamLink()
    await RequestUserData()
    await RequestMyProfile()
    await RequestSession()
    await ValidateSession()

    // Připojujeme se k MongoDB
    Logger.logMessage(`Připojuji se k MongoDB...`)
    MongoDB.connect(Config.ClientInfo.MongoURL)
        .then(async () => {
            Logger.logMessage(`Jsem připojen k MongoDB`)
        })
        .catch(e => {
            if (e) {
                Logger.logError(`Chyba při připojování na MongoDB: ${e}`)
            }
        })

    // Připojujeme se k SQL
    Logger.logMessage(`Připojuji se k SQL...`)
    await MySQL.connect()

    // Připojujeme se na Discord
    Discord.connect(Config.ClientInfo.ClientToken).then(() => {
        // Načteme si eventy, na co dělat event handler, když je to zbytečný a můžeme si je načíst snadno zde.
        Debug()
        Error()
        Ready()
        InviteCreate()
        InviteDelete()
        InteractionCreate()
        MessageCreate()
        MessageDelete()
        MessageUpdate()
        GuildMemberAdd()
        GuildMemberUpdate()
    })
})

process.on("uncaughtException", (message) => {
    Logger.logError(`[Uncaught Exception]: ${message}`)
    return
})

process.on("uncaughtExceptionMonitor", (message) => {
    Logger.logError(`[Uncaught Exception Monitor]: ${message}`)
    return
})

process.on("unhandledRejection", (message) => {
    Logger.logError(`[Unhandled Rejection]: ${message}`)
    return
})

export {
    Discord as Discord,
    Config as Config,
    Logger as Console,
    //MongoDB as Mongo,
    Server as Server,
    MySQL as SQL
}