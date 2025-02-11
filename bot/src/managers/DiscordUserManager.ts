import mongoose from "mongoose";

enum ActionType {
    Mute = "Mute",
    Warn = "Warn",
    Ban = "Ban",
    Blacklist = "Blacklist"
}

const PunishmentSchema = new mongoose.Schema({
    Type: {
        required: true,
        enum: Object.values(ActionType),
        default: ActionType.Warn
    },
    details: {
        type: Object,
        required: false
    },
    Date: {
        type: Date,
        default: Date.now
    }
})

export const DiscordUserSchema = new mongoose.Schema({
    UserId: {
        type: String,
        required: true,
    },
    Level: {
        type: Number,
        default: 0,
    },
    XP: {
        type: Number,
        default: 0,
    },
    Punishments: [PunishmentSchema],
    LastXP: {
        type: Date,
        default: Date.now,
    },
}, { collection: "DiscordUsers" });