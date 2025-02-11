import { DiscordClient, Server } from "../../../../Index";
import { Request, Response } from "express";
import { GetGlobalConfig } from "../../../../managers/GlobalConfigManager";
import { Guild } from "discord.js";

export default async function (Request: Request, Response: Response) {
    const GlobalConfig = await GetGlobalConfig()

    return Response.status(200).send({
        clientUpdate: {
            clientGuilds: DiscordClient.guilds.cache.map((Guild: Guild) => ({
                guildId: Guild.id,
                guildName: Guild.name,
                memberCount: Guild.memberCount,
                guildImage: Guild.iconURL({ forceStatic: false, size: 128 }),
                guildBannerURL: Guild.bannerURL({ forceStatic: false, size: 128 }),
                guildOwnerId: Guild.ownerId,
                clientMemberSince: Guild.members.cache.get(DiscordClient?.user?.id || "")?.joinedAt,
                serverBadge: GlobalConfig.GuildIds.Default === Guild.id ? "DEFAULT" : GlobalConfig.GuildIds.Logs === Guild.id ? "LOGS" : GlobalConfig.GuildIds.Testing === Guild.id ? "TESTING" : "NONE"
            }))
        }
    });
}