import { Server, DiscordClient } from "../../../../Index";
import { totalmem } from "node:os";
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
            clientState: {
                clientPing: DiscordClient.ws.ping,
                clientUptime: DiscordClient.uptime,
                clientRamUsage: process.memoryUsage().heapUsed / 1024 / 1024,
                clientTotalRam: totalmem() / 1024 / 1024,
                clientTotalGuilds: DiscordClient.guilds.cache.size,
            }
        }
    });
}