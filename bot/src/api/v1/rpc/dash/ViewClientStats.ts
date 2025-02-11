import { Server, DiscordClient } from "../../../../Index";
import { Request, Response } from "express";
import os from "os"

export default async function (Request: Request, Response: Response) {
    const ServerInfo = Server.GetServerInfo();

    const osTypes = {
        'Windows_NT': 'Windows',
        'Linux': 'Linux',
        'Darwin': 'macOS',
        'SunOS': 'Solaris',
        'FreeBSD': 'FreeBSD',
        'OpenBSD': 'OpenBSD',
        'AIX': 'AIX',
        'HP-UX': 'HP-UX',
        'NetBSD': 'NetBSD'
    };
    
    return Response.status(200).send({
        clientUpdate: {
            clientState: {
                clientPing: DiscordClient.ws.ping,
                clientUptime: DiscordClient.uptime,
                clientRamUsage: process.memoryUsage().heapUsed / 1024 / 1024,
                clientTotalRam: os.totalmem() / 1024 / 1024,
                clientTotalGuilds: DiscordClient.guilds.cache.size,
                clientOS: `${osTypes[os.type() as keyof typeof osTypes]} ${os.release()}`,
                clientNodeVer: process.version || "N/A",
                clientNpmVer: process.env.npm_package_version || "N/A",
                clientApiVer: ServerInfo.APIVersion
            }
        }
    });
}