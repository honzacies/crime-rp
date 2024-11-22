import mongoose from "mongoose";

export const Config = new mongoose.Schema({
    AntiGhostPing: {
        isEnabled: { type: Boolean, required: true },
        whenFlagUserMentions: { type: Number, required: true },
        whenFlagAtLeastMentions: { type: Number, required: true },
        muteUser: { type: Boolean, required: true },
        whenMute: { type: Number, required: true },
        muteReason: { type: String, required: true },
        muteDurationMinutes: { type: Number, required: true },
        sendUserEmbed: {
            send: { type: Boolean, required: true },
            content: {
                title: { type: String, required: true },
                description: { type: String, required: true },
                color: { type: String, required: true },
                timestamp: { type: Boolean, required: true },
                footer: {
                    text: { type: String, required: true },
                    iconUrl: { type: String, required: true }
                }
            }
        }
    },
    AntiLink: {
        isEnabled: { type: Boolean, required: true },
        muteUser: { type: Boolean, required: true },
        deleteMessage: { type: Boolean, required: true },
        inviteCheckRegex: { type: String, required: true },
        urlCheckRegex: { type: String, required: true },
        flagOnlyInvites: { type: Boolean, required: true },
        flagAllLinks: { type: Boolean, required: true },
        whenMute: { type: Number, required: true },
        disableInTickets: { type: Boolean, required: true },
        allowLinksInChannels: { type: Array, required: true },
        allowInvitesInChannels: { type: Array, required: true }
    },
    AntiSpam: {
        isEnabled: { type: Boolean, required: true },
        whenFlagSimilarity: { type: Number, required: true },
        muteUser: { type: Boolean, required: true },
        whenMute: { type: Number, required: true },
        muteReason: { type: String, required: true },
        mutedMessage: {
            classic: {
                send: { type: Boolean, required: true },
                content: { type: String, required: true }
            },
            embed: {
                send: { type: Boolean, required: true },
                content: {
                    title: { type: String, required: true },
                    description: { type: String, required: true },
                    color: { type: String, required: true },
                    timestamp: { type: Boolean, required: true },
                    footer: {
                        text: { type: String, required: true },
                        iconUrl: { type: String, required: true }
                    }
                }
            }
        },
        muteDurationMinutes: { type: Number, required: true },
        disableInTickets: { type: Boolean, required: true },
        excludeChannels: { type: Array, required: true }
    },
    AutoNameday: {
        isEnabled: { type: Boolean, required: true },
        channelId: { type: String, required: true },
        namedayMessage: {
            classic: {
                send: { type: Boolean, required: true },
                content: { type: String, required: true },
            },
            embed: {
                send: { type: Boolean, required: true },
                title: { type: String, required: true },
                description: { type: String, required: true },
                color: { type: String, required: true },
                timestamp: { type: Boolean, required: true },
                footer: {
                    text: { type: String, required: true },
                    iconUrl: { type: String, required: true },
                }
            }
        }
    },
    BoostHandler: {
        isEnabled: { type: Boolean, required: true },
        handleNewBoosts: { type: Boolean, required: true },
        handleRemovedBoosts: { type: Boolean, required: true },
        sendNewBoostMessage: { type: Boolean, required: true },
        sendRemovedBoostMessage: { type: Boolean, required: true },
        boostRoleId: { type: String, required: true },
        boostChannelId: { type: String, required: true },
        boostRemovedChannelId: { type: String, required: true },
        boostAddedMessage: {
            classic: {
                send: { type: Boolean, required: true },
                content: { type: String, required: true }
            },
            embed: {
                title: { type: String, required: true },
                description: { type: String, required: true },
                color: { type: String, required: true },
                timestamp: { type: Boolean, required: true },
                footer: {
                    text: { type: String, required: true },
                    iconUrl: { type: String, required: true }
                }
            }
        },
        boostRemovedMessage: {
            classic: {
                send: { type: Boolean, required: true },
                content: { type: String, required: true }
            },
            embed: {
                title: { type: String, required: true },
                description: { type: String, required: true },
                color: { type: String, required: true },
                timestamp: { type: Boolean, required: true },
                footer: {
                    text: { type: String, required: true },
                    iconUrl: { type: String, required: true }
                }
            }
        }
    },
    Counting: {
        isEnabled: { type: Boolean, required: true },
        channelId: { type: String, required: true },
        correctEmoji: { type: String, required: true },
        wrongEmoji: { type: String, required: true },
        reactToWrongNumber: { type: Boolean, required: true },
        reactToCorrectNumber: { type: Boolean, required: true },
        wrongNumberMessage: {
            classic: {
                send: { type: Boolean, required: true },
                content: { type: String, required: true }
            },
            embed: {
                send: { type: Boolean, required: true },
                title: { type: String, required: true },
                description: { type: String, required: true },
                color: { type: String, required: true },
                timestamp: { type: Boolean, required: true },
                footer: {
                    text: { type: String, required: true },
                    iconUrl: { type: String, required: true }
                }
            }
        }
    },
    CrimeRoleplay: {
        isEnabled: { type: Boolean, required: true },
        targetedString: { type: String, required: true },
        emoji: { type: String, required: true }
    },
    Leveling: {
        channelId: { type: String, required: true },
        isEnabled: { type: Boolean, required: true },
        sendLevelUpMessage: { type: Boolean, required: true },
        levelUpRoles: [{
            level: { type: Number, required: true },
            roleId: { type: String, required: true }
        }],
        levelUpMessage: {
            classic: {
                send: { type: Boolean, required: true },
                content: { type: String, required: true }
            },
            embed: {
                send: { type: Boolean, required: true },
                title: { type: String, required: true },
                description: { type: String, required: true },
                color: { type: String, required: true },
                timestamp: { type: Boolean, required: true },
                footer: {
                    text: { type: String, required: true },
                    iconUrl: { type: String, required: true }
                }
            }
        },
        stackRoles: { type: Boolean, required: true },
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
                    send: { type: Boolean, required: true },
                    content: { type: String, required: true }
                },
                embed: {
                    send: { type: Boolean, required: true },
                    title: { type: String, required: true },
                    description: { type: String, required: true },
                    color: { type: String, required: true },
                    timestamp: { type: Boolean, required: true },
                    footer: {
                        text: { type: String, required: true },
                        iconUrl: { type: String, required: true }
                    }
                }
            }
        },
        edited: {
            isEnabled: { type: Boolean, required: true },
            channelId: { type: String, required: true },
            logMessage: {
                classic: {
                    send: { type: Boolean, required: true },
                    content: { type: String, required: true }
                },
                embed: {
                    send: { type: Boolean, required: true },
                    title: { type: String, required: true },
                    description: { type: String, required: true },
                    color: { type: String, required: true },
                    timestamp: { type: Boolean, required: true },
                    footer: {
                        text: { type: String, required: true },
                        iconUrl: { type: String, required: true }
                    }
                }
            }
        }
    },
    Roles: {
        whitelistedRoleId: { type: String, required: true }
    },
    ServerStats: {
        channels: [
            {
                channelId: { type: String, required: true },
                channelName: { type: String, required: true },
                track: { type: String, required: true },
            }
        ],
        isEnabled: { type: Boolean, required: true }
    },
    Tickets: {
        tvorbaTicketuModal: {
            title: { type: String, required: true },
            label: { type: String, required: true },
            style: { type: Number, required: true },
            minLength: { type: Number, required: true },
            maxLength: { type: Number, required: true },
        },
        currentTicketIndex: { type: Number, required: true },
        ticketCategoryId: { type: String, required: true },
        supportRoles: { type: Array, required: true },
        ticketChannelName: { type: String, required: true },
        ticketCreatedMessage: {
            classic: {
                send: { type: Boolean, required: true },
                content: { type: String, required: true }
            },
            embed: {
                send: { type: Boolean, required: true },
                title: { type: String, required: true },
                description: { type: String, required: true },
                color: { type: String, required: true },
                timestamp: { type: Boolean, required: true },
                footer: {
                    text: { type: String, required: true },
                    iconUrl: { type: String, required: true }
                }
            }
        },
        validCategories: [
            { name: { type: String, required: true }, id: { type: String, required: true } }
        ]
    },
    VoicePlayer: {
        isEnabled: { type: Boolean, required: true },
        joinChannelId: { type: String, required: true }
    },
    Welcomer: {
        isEnabled: { type: Boolean, required: true },
        sendWelcomeMessage: { type: Boolean, required: true },
        welcomeMessageChannel: { type: String, required: true },
        sendLeaveMessage: { type: Boolean, required: true },
        leaveMessageChannel: { type: String, required: true },
        joinMessage: {
            classic: {
                send: { type: Boolean, required: true },
                content: { type: String, required: true }
            },
            embed: {
                send: { type: Boolean, required: true },
                title: { type: String, required: true },
                description: { type: String, required: true },
                color: { type: String, required: true },
                timestamp: { type: Boolean, required: true },
                footer: {
                    text: { type: String, required: true },
                    iconUrl: { type: String, required: true }
                }
            }
        },
        addRoleToMember: { type: Boolean, required: true },
        addRoleId: { type: String, required: true }
    }
})

export const ConfigSchema = mongoose.model("Config", Config)