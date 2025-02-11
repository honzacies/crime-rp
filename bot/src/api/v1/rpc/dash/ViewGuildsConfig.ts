import { DiscordClient } from "../../../../Index";
import { Guild } from "discord.js";
import { GetGlobalConfig } from "../../../../managers/GlobalConfigManager";
import { Request, Response } from "express";

export default async function (Request: Request, Response: Response) {
    const GlobalConfig = await GetGlobalConfig()

    return Response.status(200).send({
        clientUpdate: {
            availableGuilds: DiscordClient.guilds.cache.map((Guild: Guild) => ({
                guildId: Guild.id,
                guildName: Guild.name,
                guildImage: Guild.iconURL({ forceStatic: false, size: 128 }),
                serverBadge: GlobalConfig.GuildIds.Default === Guild.id ? "DEFAULT" : GlobalConfig.GuildIds.Logs === Guild.id ? "LOGS" : GlobalConfig.GuildIds.Testing === Guild.id ? "TESTING" : "NONE"
            })),
            config: {
                GuildIds: {
                    Default: GlobalConfig.GuildIds.Default || null,
                    Logs: GlobalConfig.GuildIds.Logs || null,
                    Testing: GlobalConfig.GuildIds.Testing || null
                }
            }
        }
    });
}