import mongoose from "mongoose"

export const Session = new mongoose.Schema({
    ownerId: { type: String },
    sessionId: { type: String },
    deviceInfo: {
        browser: { type: String, required: true },
        os: { type: String, required: true },
        deviceType: { type: String, required: true },
        ipAddress: { type: String }
    },
    sessionToken: { type: String, required: false },
    logins: [{
        time: { type: Date }
    }],
    firstLoginTime: { type: Date },
    latestLoginTime: { type: Date },
})

export const SessionSchema = mongoose.model("Session", Session)