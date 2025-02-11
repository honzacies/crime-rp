import { DiscordClient } from "../../../../Index";
import { Role } from "discord.js";
import { GetGlobalConfig } from "../../../../managers/GlobalConfigManager";
import { Request, Response } from "express";

export default async function (Request: Request, Response: Response) {
    const GlobalConfig = await GetGlobalConfig()

    const MainGuild = DiscordClient.guilds.cache.get(GlobalConfig.GuildIds.Default || "");

    if (MainGuild?.roles.cache.has(Request.body.wantedRole)) {
        const GuildRole = MainGuild?.roles.cache.get(Request.body.wantedRole)

        const EveryoneRole = MainGuild?.roles.cache.find(role => role.name === "@everyone");

        if (EveryoneRole?.id === GuildRole?.id || GuildRole?.managed) {
            // if the role is everyone
            return Response.status(400).send({
                clientUpdate: {
                    error: {
                        message: `INVALID_ENTITY`,
                        rejected: true
                    }
                }
            });
        }

        return Response.status(200).send({
            clientUpdate: {
                availableRoles: GlobalConfig.GuildIds.Default ? DiscordClient.guilds.cache.get(GlobalConfig.GuildIds.Default)?.roles.cache.filter((Role: Role) => !Role.managed && Role.editable && Role.name !== "@everyone").map((Role: Role) => ({
                    roleId: Role.id,
                    roleName: Role.name,
                    roleColor: Role.hexColor,
                    rolePosition: Role.position,
                })) : null,
                config: {
                    Roles: {
                        StaffRoles: GlobalConfig.Roles.StaffRoles,
                    }
                }
            }
        });
    } else {
        // if the role isn't found on this guild
        return Response.status(400).send({
            clientUpdate: {
                error: {
                    message: `ENTITY_NOT_FOUND`,
                    rejected: true
                }
            }
        });
    }
}