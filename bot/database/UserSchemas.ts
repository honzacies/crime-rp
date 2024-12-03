import mongoose from "mongoose"
import { randomBytes } from "crypto"

export const ZadostSchema = new mongoose.Schema({
    createdAt: { type: Date, default: Date.now },
    status: { type: String, default: "RECEIVED" },
    isClaimed: { type: Boolean, default: false },
    claimedBy: { type: String, default: "" },
})

export const UserWarnSchema = new mongoose.Schema({
    warnedBy: {
        type: String,
        required: true
    },
    reason: {
        type: String,
        required: true
    },
    warnedAt: {
        type: String,
        required: true
    },
    valid: {
        type: Boolean,
        required: false,
        default: true
    }
})

export const UserBanSchema = new mongoose.Schema({
    bannedBy: {
        type: String,
        required: true
    },
    reason: {
        type: String,
        required: true
    },
    bannedAt: {
        type: String,
        required: true
    },
    valid: {
        type: Boolean,
        required: false,
        default: true
    }
})

export const UserKickSchema = new mongoose.Schema({
    kickedBy: {
        type: String,
        required: true
    },
    reason: {
        type: String,
        required: true
    },
    kickedAt: {
        type: String,
        required: true
    }
})

export const UserTimeoutSchema = new mongoose.Schema({
    mutedBy: {
        type: String,
        required: true
    },
    reason: {
        type: String,
        required: true
    },
    expires: {
        type: String,
        required: true
    },
    mutedAt: {
        type: String,
        required: true
    },
    unmuted: {
        type: Boolean,
        required: false,
        default: false
    }
})

export const UserTempBanSchema = new mongoose.Schema({
    bannedBy: {
        type: String,
        required: true
    },
    reason: {
        type: String,
        required: true
    },
    bannedAt: {
        type: String,
        required: true
    },
    valid: {
        type: Boolean,
        required: false,
        default: true
    }
})

export const UserBotPunishmentHistorySchema = new mongoose.Schema({
    type: { type: String, required: true },
    reason: { type: String, default: "N/A" },
    date: { type: Date, default: new Date() },
    expire: { type: Date, required: true },
    punishmentId: { type: String, required: false, default: randomBytes(4).toString("hex") }
})

export const User = new mongoose.Schema({
    userId: {
        type: String,
        required: true
    },
    guildId: {
        type: String,
        required: true
    },
    leveling: {
        level: {
            type: Number,
            required: false,
            default: 0
        },
        xp: {
            type: Number,
            required: false,
            default: 0
        }
    },
    moderation: {
        warns: [UserWarnSchema],
        bans: [UserBanSchema],
        kicks: [UserKickSchema],
        timeouts: [UserTimeoutSchema],
        tempBans: [UserTempBanSchema],
        history: [UserBotPunishmentHistorySchema]
    },
    tickets: [{ channelId: { type: String, required: true } }],
    isMuted: {
        type: Boolean,
        default: false
    },
    web: {
        connected: {
            type: Boolean,
            default: false
        },
        discordRefreshToken: {
            type: String,
            required: false
        },
        discordAuthorizedAt: {
            type: Date,
            required: false
        },
        steamUserData: {
            authorizedAt: {
                type: Date,
                required: false
            },
            steamId: {
                type: String,
                required: false
            },
            username: {
                type: String,
                required: false
            },
            profileUrl: {
                type: String,
                required: false
            },
            avatar: {
                type: String,
                required: false
            },
            location: {
                type: String,
                required: false
            }
        },
        usedInvite: {
            state: {
                type: String,
                required: false
            },
            usedAt: {
                type: Date,
                required: false
            }
        },
        userAccessToken: {
            type: String,
            required: false
        },
        permissions: {
            viewDashboard: {
                type: Boolean,
                required: false
            },
            viewClientSettings: {
                type: Boolean,
                required: false
            },
            viewDiscordMembers: {
                type: Boolean,
                required: false
            },
            viewClientConfiguration: {
                type: Boolean,
                required: false
            },
            grantAllPermissions: {
                type: Boolean,
                required: false
            }
        },
        zadosti: [ZadostSchema]
    }
})

export const UserSchema = mongoose.model("User", User)