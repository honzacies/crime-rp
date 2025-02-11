import mongoose from "mongoose";
import { Logger } from "../Index";

export const GlobalConfigSchema = new mongoose.Schema({
    WebsiteUsers: {
        type: Number,
        default: 0,
    },
    DiscordUsers: {
        type: Number,
        default: 0
    },
    TotalSessions: {
        type: Number,
        default: 0
    },
    NextWebsiteUserId: {
        type: Number,
        default: 1,
    },
    GuildIds: {
        Default: {
            type: String,
            default: ""
        },
        Logs: {
            type: String,
            default: ""
        },
        Testing: {
            type: String,
            default: ""
        }
    },
    Roles: {
        StaffRoles: [{
            RoleId: String
        }],
        StaffRolesPermissions: [{
            RoleId: String,
            Permissions: {
                type: Object,
                default: {}
            }
        }]
    }
}, { collection: "GlobalConfig" });

export const GlobalConfigModel = mongoose.model('GlobalConfig', GlobalConfigSchema);

export async function UpdateDefaultGuildId(GuildId: string) {
    const GlobalConfig = await GlobalConfigModel.findOne();

    if (GlobalConfig) {
        if (GlobalConfig.GuildIds) {
            GlobalConfig.GuildIds.Default = GuildId;
        }
        await GlobalConfig.save();
    }
}

export async function UpdateLogsGuildId(GuildId: string) {
    const GlobalConfig = await GlobalConfigModel.findOne();

    if (GlobalConfig) {
        if (GlobalConfig.GuildIds) {
            GlobalConfig.GuildIds.Logs = GuildId;
        }
        await GlobalConfig.save();
    }
}

export async function UpdateTestingGuildId(GuildId: string) {
    const GlobalConfig = await GlobalConfigModel.findOne();

    if (GlobalConfig) {
        if (GlobalConfig.GuildIds) {
            GlobalConfig.GuildIds.Testing = GuildId;
        }
        await GlobalConfig.save();
    }
}

export async function GetGlobalConfig(): Promise<GlobalConfig> {
    const GlobalConfigCopy = await GlobalConfigModel.findOne();
    const ToReturn = {
        GlobalConfigExists: GlobalConfigCopy !== null,
        WebsiteUsers: GlobalConfigCopy?.WebsiteUsers || null,
        NextWebsiteUserId: GlobalConfigCopy?.NextWebsiteUserId || null,
        GuildIds: {
            Default: GlobalConfigCopy?.GuildIds?.Default || null,
            Logs: GlobalConfigCopy?.GuildIds?.Logs || null,
            Testing: GlobalConfigCopy?.GuildIds?.Testing || null
        },
        Roles: {
            StaffRoles: GlobalConfigCopy?.Roles?.StaffRoles || null,
            StaffRolesPermissions: GlobalConfigCopy?.Roles?.StaffRolesPermissions || null
        }
    } as GlobalConfig
    return ToReturn
}

export async function CreateDefaultGlobalConfig(): Promise<void> {
    const GlobalConfig = new GlobalConfigModel({
        WebsiteUsers: 0,
        DiscordUsers: 0,
        TotalSessions: 0,
        NextWebsiteUserId: 1,
        GuildIds: {
            Default: "",
            Logs: "",
            Testing: ""
        }
    })

    await GlobalConfig.save()
}

export async function IncreaseWebsiteUserId(): Promise<void> {
    const GlobalConfig = await GlobalConfigModel.findOne();

    if (GlobalConfig) {
        GlobalConfig.NextWebsiteUserId = GlobalConfig.NextWebsiteUserId + 1;
        await GlobalConfig.save();
    }
}

export async function IncreaseWebsiteUsers(): Promise<void> {
    const GlobalConfig = await GlobalConfigModel.findOne();

    if (GlobalConfig) {
        GlobalConfig.WebsiteUsers = GlobalConfig.WebsiteUsers + 1;
        await GlobalConfig.save();
    }
}

export async function DecreaseWebsiteUsers(): Promise<void> {
    const GlobalConfig = await GlobalConfigModel.findOne();

    if (GlobalConfig) {
        GlobalConfig.WebsiteUsers = GlobalConfig.WebsiteUsers - 1;
        await GlobalConfig.save();
    }
}

export async function IncreaseTotalSessions(): Promise<void> {
    const GlobalConfig = await GlobalConfigModel.findOne();

    if (GlobalConfig) {
        GlobalConfig.TotalSessions = GlobalConfig.TotalSessions + 1;
        await GlobalConfig.save();
    }
}

export async function DecreaseTotalSessions(): Promise<void> {
    const GlobalConfig = await GlobalConfigModel.findOne();

    if (GlobalConfig) {
        GlobalConfig.TotalSessions = GlobalConfig.TotalSessions - 1;
        await GlobalConfig.save();
    }
}

export async function IncreaseDiscordUsers(): Promise<void> {
    const GlobalConfig = await GlobalConfigModel.findOne();

    if (GlobalConfig) {
        GlobalConfig.DiscordUsers = GlobalConfig.DiscordUsers + 1;
        await GlobalConfig.save();
    }
}

export async function DecreaseDiscordUsers(): Promise<void> {
    const GlobalConfig = await GlobalConfigModel.findOne();

    if (GlobalConfig) {
        GlobalConfig.DiscordUsers = GlobalConfig.DiscordUsers - 1;
        await GlobalConfig.save();
    }
}

export async function DoesGlobalConfigExist(): Promise<void> {
    Logger.Log(`GlobalConfig`, `Hledám globální konfiguraci...`, `info`, 57)
    const CurrentGlobalConfig = await GetGlobalConfig()

    if (!CurrentGlobalConfig.GlobalConfigExists) {
        Logger.Log(`GlobalConfig`, `Základní globální konfigurace vytvořena!`, `info`, 57)
        CreateDefaultGlobalConfig()
    } else {
        Logger.Log(`GlobalConfig`, `Globální konfigurace nalezena!`, `info`, 57)
    }
}

interface GlobalConfig {
    GlobalConfigExists: boolean;
    WebsiteUsers: number | null;
    DiscordUsers: number | null;
    TotalSessions: number | null;
    NextWebsiteUserId: number | null;
    GuildIds: {
        Default: string | null;
        Logs: string | null;
        Testing: string | null;
    };
    Roles: {
        StaffRoles: [{
            RoleId: string;
        }] | null;
        StaffRolesPermissions: [{
            RoleId: string;
            Permissions: {
                [key: string]: boolean;
            };
        }] | null;
    };
}