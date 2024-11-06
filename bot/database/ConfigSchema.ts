import mongoose from "mongoose";

export const Config = new mongoose.Schema({
    AntiGhostPing: {
        isEnabled: { type: Boolean, required: false },
        whenFlag: { type: Number, required: false },
        whenFlagUserMentions: { type: Number, required: false },
        flagRemovedMessages: { type: Boolean, required: false },
        muteUser: { type: Boolean, required: false },
        whenMute: { type: Number, required: false },
        muteReason: { type: String, required: false },
        muteDurationMinutes: { type: Boolean, required: false },
        sendUserEmbed: {
            send: { type: Boolean, required: false },
            content: {
                title: { type: String, required: false },
                description: { type: String, required: false },
                color: { type: String, required: false },
                timestamp: { type: Boolean, required: false },
                footer: {
                    text: { type: String, required: false },
                    iconUrl: { type: String, required: false }
                }
            }
        }
    },
    AntiLink: {
        isEnabled: { type: Boolean, required: false },
        muteUser: { type: Boolean, required: false },
        deleteMessage: { type: Boolean, required: false },
        inviteCheckRegex: { type: RegExp, required: false },
        urlCheckRegex: { type: RegExp, required: false },
        flagOnlyInvites: { type: Boolean, required: false },
        flagAllLinks: { type: Boolean, required: false },
        whenMute: { type: Number, required: false },
        disableInTickets: { type: Boolean, required: false },
        allowLinksInChannels: { type: Array, required: false },
        allowInvitesInChannels: { type: Array, required: false }
    },
    AntiSpam: {
        isEnabled: { type: Boolean, required: false },
        antiFlood: { type: Boolean, required: false },
        whenFlagSimilarity: { type: Number, required: false },
        whenMute: { type: Boolean, required: false },
        muteReason: { type: String, required: false },
        sendUserEmbed: {
            send: { type: Boolean, required: false },
            content: {
                title: { type: String, required: false },
                description: { type: String, required: false },
                color: { type: String, required: false },
                timestamp: { type: Boolean, required: false },
                footer: {
                    text: { type: String, required: false },
                    iconUrl: { type: String, required: false }
                }
            }
        },
        excludeChannels: { type: Array, required: false }
    },
    BoostHandler: {
        isEnabled: { type: Boolean, required: false },
        handleNewBoosts: { type: Boolean, required: false },
        handleRemovedBoosts: { type: Boolean, required: false },
        boostRoleId: { type: String, required: false },
        boostChannelId: { type: String, required: false },
        boostAddedEmbed: {
            title: { type: String, required: false },
            description: { type: String, required: false },
            color: { type: String, required: false },
            timestamp: { type: Boolean, required: false },
            footer: {
                text: { type: String, required: false },
                iconUrl: { type: String, required: false }
            }
        }
    },
    Counting: {
        isEnabled: { type: Boolean, required: false },
        channelId: { type: String, required: false },
        correctEmoji: { type: String, required: false },
        wrongEmoji: { type: String, required: false },
        wrongNumberMessage: {
            classic: {
                send: { type: Boolean, required: false },
                content: { type: String, required: false }
            },
            embed: {
                send: { type: Boolean, required: false },
                title: { type: String, required: false },
                description: { type: String, required: false },
                color: { type: String, required: false },
                timestamp: { type: Boolean, required: false },
                footer: {
                    text: { type: String, required: false },
                    iconUrl: { type: String, required: false }
                }
            }
        }
    },
    CrimeRoleplay: {
        isEnabled: { type: Boolean, required: false },
        targetedString: { type: String, required: false },
        emoji: { type: String, required: false }
    },
    Tickets: {
        tvorbaTicketuModal: {
            title: { type: String, required: false },
            label: { type: String, required: false },
            style: { type: Enumerator, required: false },
            minLength: { type: Number, required: false },
            maxLength: { type: Number, required: false },
        },
        ticketCategoryId: { type: String, required: false },
        supportRoles: { type: Array, required: false },
        ticketChannelName: { type: String, required: false },
        ticketCreatedMessage: {
            classic: {
                send: { type: Boolean, required: false },
                content: { type: String, required: false }
            },
            embed: {
                send: { type: Boolean, required: false },
                title: { type: String, required: false },
                description: { type: String, required: false },
                color: { type: String, required: false },
                timestamp: { type: Boolean, required: false },
                footer: {
                    text: { type: String, required: false },
                    iconUrl: { type: String, required: false }
                }
            }
        },
        validCategories: {
            
        }
    },
    VoicePlayer: {

    },
    Leveling: {

    }
})

export const ConfigSchema = mongoose.model("Config", Config)