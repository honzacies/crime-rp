import mongoose from "mongoose";

export const Navrh = new mongoose.Schema({
    messageId: {
        type: String,
        required: true
    },
    author: {
        displayName: {
            type: String,
            required: true
        },
        avatarUrl: {
            type: String,
            required: true
        }
    },
    channelId: {
        type: String,
        required: true
    },
    authorId: {
        type: String,
        required: true
    },
    createdAt: {
        type: Date,
        required: true
    },
    suggestionId: {
        type: String,
        required: true
    },
    suggestion: {
        type: String,
        required: true
    },
    interactions: [
        {
            interaction: {
                type: String,
                required: false
            },
            userId: {
                type: String,
                required: false
            },
            author: {
                displayName: {
                    type: String,
                    required: false
                },
                avatarUrl: {
                    type: String,
                    required: false
                }
            },
            
        }
    ]
})

export const NavrhSchema = mongoose.model("Navrh", Navrh)