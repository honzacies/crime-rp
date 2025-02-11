import mongoose from "mongoose";

const GlobalConfigSchema = new mongoose.Schema({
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
            default: "none"
        },
        Logs: {
            type: String,
            default: "none"
        },
        Testing: {
            type: String,
            default: "none"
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

const GlobalConfigModel = mongoose.model('GlobalConfig', GlobalConfigSchema);

export default GlobalConfigModel
export { GlobalConfigSchema }