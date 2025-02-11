import { ActivityType } from "discord.js"
import { DiscordClient, Logger } from "../../Index"

export default () => {
    DiscordClient.on("ready", () => {
        Logger.Log(`Discord`, `Přihlášen k Discord API jako ${DiscordClient.user?.displayName} (${DiscordClient.user?.id})`, `info`, 69)
        Logger.Log(`Discord`, `Načítám příkazy...`, `info`, 69)
        DiscordClient.LoadCommands()

        Logger.Log(`Discord`, `Základní status nastaven!`, `info`, 69)
        DiscordClient.user?.setActivity({ type: ActivityType.Playing, name: `Crime Roleplay` })
    })
}