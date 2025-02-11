import mongoose from "mongoose";
import crypto from "node:crypto"

export const SessionLogs = new mongoose.Schema({
    Action: {
        type: String,
        required: true
    },
    Timestamp: {
        type: Date,
        default: Date.now()
    },
    Details: {
        type: Object,
        default: {}
    },
    Suspicious: {
        type: Boolean,
        default: false
    }
})

const UserSessionSchema = new mongoose.Schema({
    ExpiryDate: {
        type: Date,
        required: true
    },
    SessionId: {
        type: String,
        required: true
    },
    SessionIP: {
        type: String,
        default: "N/A"
    },
    SessionUA: {
        type: String,
        required: true
    },
    SessionBelongsTo: {
        type: String,
        required: true
    },
    SessionLocked: {
        type: Boolean,
        default: false
    },
    SessionLockInfo: {
        lockReason: {
            type: String,
            default: null
        },
        lockedAt: {
            type: Date,
            default: null
        },
        lockedBy: {
            type: Number,
            default: null
        }
    },
    SessionLogs: {
        type: Array,
        default: []
    },
    LastLogin: {
        type: Date,
        default: Date.now
    },
    SessionBrowser: {
        name: {
            type: String,
            default: ""
        },
        version: {
            type: String,
            default: ""
        }
    },
    SessionOS: {
        name: {
            type: String,
            default: ""
        },
        version: {
            type: String,
            default: ""
        }
    },
}, { collection: "UserSessions" });

export const UserSessionModel = mongoose.model("UserSession", UserSessionSchema);

interface CreateSessionInfo {
    SessionUA: string,
    SessionBelongsTo: string,
    SessionBrowser: { name: string, version: string },
    SessionIP: string,
    SessionOS: { name: string, version: string }
}

interface SessionLog {
    Action: string,
    Timestamp: Date,
    Details: Object | undefined,
    Suspicious: boolean
}

export async function GetAllSessions() {
    const SessionList = await UserSessionModel.find()
    return SessionList
}

export async function GetSession(SessionId: string) {
    const Session = await UserSessionModel.findOne({ SessionId: SessionId })
    if (Session) {
        return Session
    } else {
        return null
    }
}

export async function CreateNewSession(Info: CreateSessionInfo) {
    try {
        let CurrentDate = new Date();
        CurrentDate.setDate(CurrentDate.getDate() + 7);

        const SessionId = crypto.randomBytes(32).toString('hex');

        const Session = new UserSessionModel({
            SessionId: SessionId,
            SessionIP: Info.SessionIP,
            SessionUA: Info.SessionUA,
            SessionBelongsTo: Info.SessionBelongsTo,
            SessionBrowser: {
                name: Info.SessionBrowser.name || "N/A",
                version: Info.SessionBrowser.version || "N/A"
            },
            SessionOS: {
                name: Info.SessionOS.name || "N/A",
                version: Info.SessionOS.version || "N/A"
            },
            ExpiryDate: CurrentDate,
            LastLogin: new Date()
        })

        await Session.save()
        return {
            success: true,
            SessionId: SessionId
        }
    } catch (e) {
        if (e) {
            return {
                error: e,
                SessionId: null
            }
        }
    }
}

export async function WriteSessionLog(SessionId: string, Log: SessionLog) {
    const Session = await UserSessionModel.findOne({ SessionId: SessionId })

    if (Session) {
        try {
            Session.SessionLogs.push(Log)
            await Session.save()
            return {
                success: true
            }
        } catch (e) {
            return {
                error: e
            }
        }
    } else {
        return {
            error: "INVALID_SESSION"
        }
    }
}

export async function TerminateSession(SessionId: string) {
    const Session = await UserSessionModel.findOne({ SessionId: SessionId })

    if (Session) {
        try {
            await UserSessionModel.deleteOne({ SessionId: SessionId });
            return {
                success: true
            }
        } catch(e) {
            if(e) {
                return {
                    error: e
                }
            }
        }
    } else {
        return {
            error: "INVALID_SESSION"
        }
    }
}