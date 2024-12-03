import mongoose from "mongoose"

export const Device = new mongoose.Schema({
    userAgent: { type: String, required: true },
    deviceId: { type: String, required: true },
    width: { type: Number, required: true },
    height: { type: Number, required: true },
    ownedBy: { type: String, default: "" },
    loggedIn: { type: Boolean, default: false },
    lastView: { type: Date, default: Date.now },
    privateKey: { type: String, required: true }
})

export const DeviceSchema = mongoose.model("Device", Device)