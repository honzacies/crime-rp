import Config from "../Config.json";
import Mongo from "./classes/Mongo";
import Discord from './classes/Discord';
import { DoesGlobalConfigExist } from "./managers/GlobalConfigManager"
import Server from './classes/Server';
import { Console } from "./classes/Console";

const DiscordClient = new Discord()
const API = new Server();
const Request = API.Request
const Response = API.Response
const MongoDB = new Mongo()
const Logger = new Console()

Logger.Log(`Server`, `Zapínám server...`, `info`, 208)
API.Start().then(() => {
    Logger.Log(`Server`, `Načítám všechny endpointy...`, `info`, 208)
    API.LoadAllRoutes()
    Logger.Log(`MongoDB`, `Připojuji se k databázi...`, `info`, 35)
    MongoDB.Connect().then(async () => {
        Logger.Log(`MongoDB`, `Databáze připravena!`, `info`, 35)
        DoesGlobalConfigExist()

        Logger.Log(`Discord`, `Načítám eventy...`, `info`, 69)
        DiscordClient.LoadEvents()
        
        DiscordClient.Connect()
        .catch((e) => {
            if(e) {
                Logger.Log(`Discord`, `Nepodařilo se mi připojit k Discordu, ukončuji...`, `error`, 69)
                process.exit(0)
            }
        })
    }).catch((e) => {
        if(e) {
            Logger.Log(`MongoDB`, `Nepodařilo se mi připojit k MongoDB, ukončuji...`, `error`, 35)
            process.exit(0)
        }
    })
}).catch((e) => {
    if(e) {
        Logger.Log(`Server`, `Nepodařilo se mi spustit server, ukončuji...`, `error`, 208)
        process.exit(0)
    }
})

export {
    API as Server,
    Request as Request,
    Response as Response,
    MongoDB as Mongo,
    DiscordClient as DiscordClient,
    Config as Config,
    Logger as Logger
}