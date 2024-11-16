import mongoose from "mongoose";

export const Config = new mongoose.Schema({
    AntiGhostPing: {
        isEnabled: { type: Boolean, required: false },
        whenFlagUserMentions: { type: Number, required: false },
        whenFlagAtLeastMentions: { type: Number, required: false },
        muteUser: { type: Boolean, required: false },
        whenMute: { type: Number, required: false },
        muteReason: { type: String, required: false },
        muteDurationMinutes: { type: Number, required: false },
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
        inviteCheckRegex: { type: String, required: false },
        urlCheckRegex: { type: String, required: false },
        flagOnlyInvites: { type: Boolean, required: false },
        flagAllLinks: { type: Boolean, required: false },
        whenMute: { type: Number, required: false },
        disableInTickets: { type: Boolean, required: false },
        allowLinksInChannels: { type: Array, required: false },
        allowInvitesInChannels: { type: Array, required: false }
    },
    AntiSpam: {
        isEnabled: { type: Boolean, required: false },
        whenFlagSimilarity: { type: Number, required: false },
        muteUser: { type: Boolean, required: false },
        whenMute: { type: Number, required: false },
        muteReason: { type: String, required: false },
        mutedMessage: {
            classic: {
                send: { type: Boolean, required: false },
                content: { type: String, required: false }
            },
            embed: {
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
        muteDurationMinutes: { type: Number, required: false },
        disableInTickets: { type: Boolean, required: false },
        excludeChannels: { type: Array, required: false }
    },
    BoostHandler: {
        isEnabled: { type: Boolean, required: false },
        handleNewBoosts: { type: Boolean, required: false },
        handleRemovedBoosts: { type: Boolean, required: false },
        sendNewBoostMessage: { type: Boolean, required: false },
        sendRemovedBoostMessage: { type: Boolean, required: false },
        boostRoleId: { type: String, required: false },
        boostChannelId: { type: String, required: false },
        boostAddedMessage: {
            classic: {
                send: { type: Boolean, required: false },
                content: { type: String, required: false }
            },
            embed: {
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
        boostRemovedMessage: {
            classic: {
                send: { type: Boolean, required: false },
                content: { type: String, required: false }
            },
            embed: {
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
    Counting: {
        isEnabled: { type: Boolean, required: false },
        channelId: { type: String, required: false },
        correctEmoji: { type: String, required: false },
        wrongEmoji: { type: String, required: false },
        reactToWrongNumber: { type: Boolean, required: false },
        reactToCorrectNumber: { type: Boolean, required: false },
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
    Leveling: {
        channelId: { type: String, required: false },
        isEnabled: { type: Boolean, required: false },
        sendLevelUpMessage: { type: Boolean, required: false },
        levelUpRoles: [{
            level: { type: Number, required: false },
            roleId: { type: String, required: false }
        }],
        levelUpMessage: {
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
        stackRoles: { type: Boolean, required: false },
        xpDrops: {
            minimalXpDrops: { type: Number, required: true },
            maximalXpDrops: { type: Number, required: true },
            requiredXpSmallAmount: { type: Number, required: true },
            requiredXpLargeAmount: { type: Number, required: true },
        }
    },
    MessageLogs: {
        deleted: {
            isEnabled: { type: Boolean, required: true },
            channelId: { type: String, required: true },
            logMessage: {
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
        edited: {
            isEnabled: { type: Boolean, required: false },
            channelId: { type: String, required: false },
            logMessage: {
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
        }
    },
    Tickets: {
        tvorbaTicketuModal: {
            title: { type: String, required: false },
            label: { type: String, required: false },
            style: { type: Number, required: false },
            minLength: { type: Number, required: false },
            maxLength: { type: Number, required: false },
        },
        currentTicketIndex: { type: Number, required: false },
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
        validCategories: [
            { name: { type: String, required: false }, id: { type: String, required: false } }
        ]
    },
    VoicePlayer: {
        isEnabled: { type: Boolean, required: false },
        joinChannelId: { type: String, required: false }
    },
    Welcomer: {
        isEnabled: { type: Boolean, required: false },
        sendWelcomeMessage: { type: Boolean, required: false },
        welcomeMessageChannel: { type: String, required: false },
        sendLeaveMessage: { type: Boolean, required: false },
        leaveMessageChannel: { type: String, required: false },
        joinMessage: {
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
    }
})

export const ConfigSchema = mongoose.model("Config", Config)