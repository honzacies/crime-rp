import { ChatInputCommandInteraction, Guild, REST, Routes, SlashCommandBuilder } from "discord.js";
import { readdirSync } from "fs";
import { Config, Console, Discord } from "../Index";

interface Command {
    SlashCommandBuilder: SlashCommandBuilder,
    Category: string,
    Callback: (interaction: ChatInputCommandInteraction) => Promise<void>
}

export default async function LoadCommands() {
    const CommandsDirectory = readdirSync("./commands")
    const CommandsJSON: any[] = []

    for (const CommandFilePath of CommandsDirectory) {
        const CommandFile = require("../commands/" + CommandFilePath) as Command

        CommandsJSON.push(CommandFile.SlashCommandBuilder.toJSON())
        Discord.Commands.set(CommandFile.SlashCommandBuilder.name, CommandFile)
    }

    Discord.guilds.cache.forEach(Guild => {
        RegisterCommands(Guild, CommandsJSON)
    })
}

export async function RegisterCommands(Guild: Guild, CommandsJSON: any[]) {
    const RestAPI = new REST({ version: '10' }).setToken(Config.ClientInfo.ClientToken)

    if (Discord.user) {
        Console.logMessage(`[CommandLoader -> RegisterCommands] Registruju příkazy na ${Guild.name} [${Guild.id}]`)

        await RestAPI.put(
            Routes.applicationGuildCommands(Discord.user.id, Guild.id),
            { body: CommandsJSON }
        ).then(() => {
            Console.logMessage(`[CommandLoader -> RegisterCommands] Registroval jsem příkazy na ${Guild.name} [${Guild.id}]`)
        }).catch((e) => {
            if(e) {
                Console.logMessage(`[CommandLoader -> RegisterCommands] Chyba při registraci na ${Guild.name} [${Guild.id}]: ${e}`)
            }
        })
    }
}