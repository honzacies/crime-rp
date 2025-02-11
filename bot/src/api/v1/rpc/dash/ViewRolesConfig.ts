import { DiscordClient } from "../../../../Index";
import { Guild, Role } from "discord.js";
import { GetGlobalConfig } from "../../../../managers/GlobalConfigManager";
import { Request, Response } from "express";

export default async function (Request: Request, Response: Response) {
    const GlobalConfig = await GetGlobalConfig()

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
                    StaffRoles: GlobalConfig.Roles.StaffRoles
                }
            }
        }
    });
}