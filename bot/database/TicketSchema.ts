import mongoose from "mongoose";

export const Ticket = new mongoose.Schema({
    authorId: {
        type: String,
        required: true
    },
    channelId: {
        type: String,
        required: true
    },
    ticketId: {
        type: String,
        required: true
    },
    ticketMembers: {
        type: Array,
        required: true
    },
    createdAt: {
        type: Date,
        required: false,
        default: new Date()
    },
    priority: {
        type: String,
        required: false,
        default: "low"
    },
    isClosed: {
        type: Boolean,
        required: false,
        default: false
    },
    isDeleted: {
        type: Boolean,
        required: false,
        default: false
    },
    isOpened: {
        type: Boolean,
        required: false,
        default: true
    },
    category: {
        type: String,
        required: true
    },
    response: {
        type: String,
        required: true
    }
})

export const TicketSchema = mongoose.model("Ticket", Ticket)