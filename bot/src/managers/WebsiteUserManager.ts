import mongoose from "mongoose";
import { GetGlobalConfig } from "./GlobalConfigManager";

export const WebsiteUserSchema = new mongoose.Schema({
    UserId: {
        type: Number,
        default: 1,
    },
    Authorization: {
        AuthorizedAt: {
            type: Date,
            default: new Date(),
        },
        AuthorizedUsing: {
            code: {
                type: String,
                default: "N/A",
            },
            state: {
                type: String,
                default: "N/A"
            }
        }
    },
    IsSuspended: {
        type: Boolean,
        default: false
    },
    SuspendInfo: {
        Reason: {
            type: String,
            default: ""
        },
        AuthorId: {
            type: Number,
            default: 0
        },
        SuspendedAt: {
            type: Date,
            default: new Date(0)
        },
        SuspendedUntil: {
            type: Date,
            default: new Date(0)
        },
        Valid: {
            type: Boolean,
            default: false
        }
    },
    IsBanned: {
        type: Boolean,
        default: false
    },
    BanInfo: {
        Reason: {
            type: String,
            default: ""
        },
        AuthorId: {
            type: Number,
            default: 0
        },
        BannedAt: {
            type: Date,
            default: new Date(0)
        },
        BannedUntil: {
            type: Date,
            default: new Date(0)
        },
        Valid: {
            type: Boolean,
            default: false
        }
    },
    IsDeleted: {
        type: Boolean,
        default: false
    },
    DeletionInfo: {
        isPendingDeletion: {
            type: Boolean,
            default: false,
        },
        Reason: {
            type: String,
            default: ""
        },
        PendingDays: {
            type: Number,
            default: 0
        }
    },
    IsVerified: {
        type: Boolean,
        default: false
    },
    Is2FAEnabled: {
        type: Boolean,
        default: false
    },
    User2FASettings: {
        Secret: {
            type: String,
            default: ""
        },
        SecretHash: {
            type: String,
            default: ""
        }
    },
    Discord: {
        UserId: {
            type: String,
            default: ""
        }
    },
    Permissions: {
        ViewClientStatus: {
            type: Boolean,
            default: false
        },
        ViewDashboard: {
            type: Boolean,
            default: false
        },
        ManageDiscordMembers: {
            type: Boolean,
            default: false
        },
        ManageDiscordRoles: {
            type: Boolean,
            default: false
        },
        ManageDiscordChannels: {
            type: Boolean,
            default: false
        },
        ManageDiscordServer: {
            type: Boolean,
            default: false
        },
        ManageWebsiteUsers: {
            type: Boolean,
            default: false
        },
        ManageWebsiteRoles: {
            type: Boolean,
            default: false
        },
        ManageWebsitePermissions: {
            type: Boolean,
            default: false
        },
        ManageWebsiteSettings: {
            type: Boolean,
            default: false
        }
    },
}, { collection: "WebsiteUsers" });

export const WebsiteUserModel = mongoose.model("WebsiteUser", WebsiteUserSchema);

export async function GetWebsiteUser(UserId: string): Promise<WebsiteUser> {
    const WebsiteUserCopy = await WebsiteUserModel.findOne({ "Discord.UserId": UserId });
    return WebsiteUserCopy?.toJSON() as WebsiteUser
}

export async function CreateWebsiteUser(UserInfo: CreateWebsiteUserProps): Promise<void> {
    const GlobalConfig = await GetGlobalConfig()
    const UserId = GlobalConfig.NextWebsiteUserId || 0

    const WebsiteUser = new WebsiteUserModel({
        UserId: UserId,
        Authorization: {
            AuthorizedUsing: {
                code: UserInfo.AuthorizationCode,
                state: UserInfo.AuthorizationState
            },
            AuthorizedAt: Date.now()
        },
        IsSuspended: false,
        SuspendInfo: {
            Reason: "",
            AuthorId: 0,
            SuspendedAt: new Date(0),
            SuspendedUntil: new Date(0),
            Valid: false
        },
        IsBanned: false,
        BanInfo: {
            Reason: "",
            AuthorId: 0,
            BannedAt: new Date(0),
            BannedUntil: new Date(0),
            Valid: false
        },
        IsDeleted: false,
        DeletionInfo: {
            isPendingDeletion: false,
            Reason: "",
            PendingDays: 0
        },
        IsVerified: false,
        Is2FAEnabled: false,
        User2FASettings: {
            Secret: "",
            SecretHash: ""
        },
        Discord: {
            UserId: UserInfo.DiscordUserId
        },
        Permissions: {
            ViewDashboard: false,
            ManageDiscordMembers: false,
            ManageDiscordRoles: false,
            ManageDiscordChannels: false,
            ManageDiscordServer: false,
            ManageWebsiteUsers: false,
            ManageWebsiteRoles: false,
            ManageWebsitePermissions: false,
            ManageWebsiteSettings: false
        }
    })

    await WebsiteUser.save()
}

interface Authorization {
    AuthorizedAt: Date;
    AuthorizedUsing: {
        code: string;
        state: string;
    };
}

interface SuspensionInfo {
    Reason: string;
    AuthorId: number;
    SuspendedAt: Date;
    SuspendedUntil: Date;
    Valid: boolean;
}

interface BanInfo {
    Reason: string;
    AuthorId: number;
    BannedAt: Date;
    BannedUntil: Date;
    Valid: boolean;
}

interface DeletionInfo {
    isPendingDeletion: boolean;
    Reason: string;
    PendingDays: number;
}

interface TwoFactorAuthSettings {
    Secret: string;
    SecretHash: string;
}

interface DiscordInfo {
    UserId: string;
}

interface Permissions {
    ViewClientStatus: boolean;
    ViewDashboard: boolean;
    ManageDiscordMembers: boolean;
    ManageDiscordRoles: boolean;
    ManageDiscordChannels: boolean;
    ManageDiscordServer: boolean;
    ManageWebsiteUsers: boolean;
    ManageWebsiteRoles: boolean;
    ManageWebsitePermissions: boolean;
    ManageWebsiteSettings: boolean;
}

interface WebsiteUser {
    UserId: number;
    Authorization: Authorization;
    IsSuspended: boolean;
    SuspendInfo: SuspensionInfo;
    IsBanned: boolean;
    BanInfo: BanInfo;
    IsDeleted: boolean;
    DeletionInfo: DeletionInfo;
    IsVerified: boolean;
    Is2FAEnabled: boolean;
    User2FASettings: TwoFactorAuthSettings;
    Discord: DiscordInfo;
    Permissions: Permissions;
}

interface CreateWebsiteUserProps {
    AuthorizationCode: string;
    AuthorizationState: string;
    DiscordUserId: string;
}
