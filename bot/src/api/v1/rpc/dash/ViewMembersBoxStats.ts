import { Server, Logger, Config, DiscordClient } from "../../../../Index";
import { Request, Response } from "express";

export default async function (Request: Request, Response: Response) {
    const ServerInfo = Server.GetServerInfo()

    return Response.status(200).send({
        clientUpdate: {
            API: {
                ok: true,
                release: ServerInfo.APIVersion,
            },
            user: {
                authenticated: true
            },
            members: DiscordClient.guilds.cache.get(Config.MainDiscordGuildId)?.members.cache.filter((Member) => !Member.user.bot).map((Member) => ({
                username: Member.user.username,
                displayName: Member.displayName,
                avatar: Member.user.displayAvatarURL({ forceStatic: false }),
            })).slice(0, 10)
        }
    });
}