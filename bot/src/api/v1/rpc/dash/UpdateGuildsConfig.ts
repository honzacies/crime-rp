import { DiscordClient } from "../../../../Index";
import { Guild } from "discord.js";
import { GetGlobalConfig, GlobalConfigModel } from "../../../../managers/GlobalConfigManager";
import { Request, Response } from "express";

function ValidateInputRequired(ID: string): Promise<boolean> {
    if(typeof ID !== "string") {
        return Promise.resolve(false)
    }
    if(DiscordClient.guilds.cache.get(ID)) {
        return Promise.resolve(true)
    }

    return Promise.resolve(false)
}

function ValidateInput(ID: string): Promise<boolean> {
    if(typeof ID !== "string") {
        return Promise.resolve(false)
    }
    if(ID === "none") {
        return Promise.resolve(true)
    }
    if(DiscordClient.guilds.cache.get(ID)) {
        return Promise.resolve(true)
    }

    return Promise.resolve(false)
}

export default async function (Request: Request, Response: Response) {
    if(Request.body.GuildIds === undefined || !Request.body.GuildIds.Default || !Request.body.GuildIds.Logs || !Request.body.GuildIds.Testing) {
        return Response.status(400).send({
            clientUpdate: {
                error: {
                    rejected: true,
                    reason: "WRONG_FORMAT"
                }
            }
        })
    }

    const GlobalConfig = await GetGlobalConfig()

    const DefaultGuildId = await ValidateInputRequired(Request.body.GuildIds.Default)
    const LogsGuildId = await ValidateInputRequired(Request.body.GuildIds.Logs)
    const TestingGuildId = await ValidateInput(Request.body.GuildIds.Testing)

    if(DefaultGuildId && LogsGuildId && TestingGuildId) {
        GlobalConfigModel.findOneAndUpdate({}, {
            $set: {
                GuildIds: {
                    Default: Request.body.GuildIds.Default,
                    Logs: Request.body.GuildIds.Logs,
                    Testing: Request.body.GuildIds.Testing
                }
            }
        }).then((Updated) => {
            return Response.status(200).send({
                clientUpdate: {
                    availableGuilds: DiscordClient.guilds.cache.map((Guild: Guild) => ({
                        guildId: Guild.id,
                        guildName: Guild.name,
                        guildImage: Guild.iconURL({ forceStatic: false, size: 128 }),
                        serverBadge: Updated?.GuildIds?.Default === Guild.id ? "DEFAULT" : Updated?.GuildIds?.Logs === Guild.id ? "LOGS" : Updated?.GuildIds?.Testing === Guild.id ? "TESTING" : "NONE"
                    })),
                    config: {
                        GuildIds: {
                            Default: Updated?.GuildIds?.Default || null,
                            Logs: Updated?.GuildIds?.Logs || null,
                            Testing: Updated?.GuildIds?.Testing || null
                        }
                    }
                }
            });
        }).catch(() => {
            return Response.status(500).send({
                clientUpdate: {
                    error: {
                        rejected: true,
                        reason: "DATABASE_DOWN"
                    }
                }
            })
        })
    } else {
        return Response.status(400).send({
            clientUpdate: {
                error: {
                    rejected: true,
                    reason: "INVALID_FORMAT"
                }
            }
        })
    }
}