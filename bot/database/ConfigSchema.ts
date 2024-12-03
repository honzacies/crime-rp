import mongoose from "mongoose";

export const Config = new mongoose.Schema({
    AntiGhostPing: {
        isEnabled: { type: Boolean, default: false },
        whenFlagUserMentions: { type: Number, default: 3 },
        whenFlagAtLeastMentions: { type: Number, default: 2 },
        muteUser: { type: Boolean, default: true },
        whenMute: { type: Number, default: 3 },
        muteReason: { type: String, default: "Ghost-pingování" },
        muteDurationMinutes: { type: Number, default: 15 },
        sendUserEmbed: {
            send: { type: Boolean, default: false },
            content: {
                title: { type: String, default: "" },
                description: { type: String, default: "" },
                color: { type: String, default: "#000000" },
                timestamp: { type: Boolean, default: false },
                footer: {
                    text: { type: String, default: "" },
                    iconUrl: { type: String, default: "" }
                }
            }
        }
    },
    AntiLink: {
        isEnabled: { type: Boolean, default: false },
        muteUser: { type: Boolean, default: true },
        deleteMessage: { type: Boolean, default: true },
        inviteCheckRegex: { type: String, default: "/(?:https?:\\/\\/)?(?:discord\\.gg|discord\\.me|top\\.gg|disboard\\.org|discordservers\\.com|discordlist\\.gg|discordapp\\.com|discordhub\\.com|discord\\.st|discor\\.gg|discord\\.com\\/invite\\/[a-zA-Z0-9]+)/" },
        urlCheckRegex: { type: String, default: "/^https?:\\/\\/[^\\s\\/$.?#].\\S*$/" },
        flagOnlyInvites: { type: Boolean, default: true },
        flagAllLinks: { type: Boolean, default: false },
        whenMute: { type: Number, default: 3 },
        disableInTickets: { type: Boolean, default: true },
        allowLinksInChannels: { type: Array, default: [] },
        allowInvitesInChannels: { type: Array, default: [] }
    },
    AntiSpam: {
        isEnabled: { type: Boolean, default: false },
        whenFlagSimilarity: { type: Number, default: 50 },
        muteUser: { type: Boolean, default: true },
        whenMute: { type: Number, default: 3 },
        muteReason: { type: String, default: "Spam" },
        mutedMessage: {
            classic: {
                send: { type: Boolean, default: false },
                content: { type: String, default: "" }
            },
            embed: {
                send: { type: Boolean, default: true },
                content: {
                    title: { type: String, default: "" },
                    description: { type: String, default: "" },
                    color: { type: String, default: "" },
                    timestamp: { type: Boolean, default: false },
                    footer: {
                        text: { type: String, default: "" },
                        iconUrl: { type: String, default: "" }
                    }
                }
            }
        },
        muteDurationMinutes: { type: Number, default: 15 },
        disableInTickets: { type: Boolean, default: false },
        excludeChannels: { type: Array, default: [] }
    },
    AutoNameday: {
        isEnabled: { type: Boolean, default: false },
        channelId: { type: String, default: "" },
        namedayMessage: {
            classic: {
                send: { type: Boolean, default: false },
                content: { type: String, default: "" },
            },
            embed: {
                send: { type: Boolean, default: true },
                title: { type: String, default: "{Day}/{Month}/{Year}" },
                description: { type: String, default: "{NamedayCz}/{NamedaySk}" },
                color: { type: String, default: "" },
                timestamp: { type: Boolean, default: false },
                footer: {
                    text: { type: String, default: "" },
                    iconUrl: { type: String, default: "" },
                }
            }
        }
    },
    BoostHandler: {
        isEnabled: { type: Boolean, default: false },
        handleNewBoosts: { type: Boolean, default: true },
        handleRemovedBoosts: { type: Boolean, default: false },
        sendNewBoostMessage: { type: Boolean, default: true },
        sendRemovedBoostMessage: { type: Boolean, default: false },
        boostRoleId: { type: String, default: "" },
        boostChannelId: { type: String, default: "" },
        boostRemovedChannelId: { type: String, default: "" },
        boostAddedMessage: {
            classic: {
                send: { type: Boolean, default: false },
                content: { type: String, default: "" }
            },
            embed: {
                title: { type: String, default: "" },
                description: { type: String, default: "" },
                color: { type: String, default: "" },
                timestamp: { type: Boolean, default: false },
                footer: {
                    text: { type: String, default: "" },
                    iconUrl: { type: String, default: "" }
                }
            }
        },
        boostRemovedMessage: {
            classic: {
                send: { type: Boolean, default: false },
                content: { type: String, default: "" }
            },
            embed: {
                title: { type: String, default: "" },
                description: { type: String, default: "" },
                color: { type: String, default: "" },
                timestamp: { type: Boolean, default: false },
                footer: {
                    text: { type: String, default: "" },
                    iconUrl: { type: String, default: "" }
                }
            }
        }
    },
    Counting: {
        isEnabled: { type: Boolean, default: false },
        channelId: { type: String, default: "" },
        correctEmoji: { type: String, default: "" },
        wrongEmoji: { type: String, default: "" },
        reactToWrongNumber: { type: Boolean, default: true },
        reactToCorrectNumber: { type: Boolean, default: true },
        wrongNumberMessage: {
            classic: {
                send: { type: Boolean, default: true },
                content: { type: String, default: "Špatné číslo! Začínáme od 1." }
            },
            embed: {
                send: { type: Boolean, default: false },
                title: { type: String, default: "" },
                description: { type: String, default: "" },
                color: { type: String, default: "" },
                timestamp: { type: Boolean, default: false },
                footer: {
                    text: { type: String, default: "" },
                    iconUrl: { type: String, default: "" }
                }
            }
        }
    },
    CrimeRoleplay: {
        isEnabled: { type: Boolean, default: false },
        targetedString: { type: String, default: "" },
        emoji: { type: String, default: "" }
    },
    Leveling: {
        channelId: { type: String, default: "" },
        isEnabled: { type: Boolean, default: false },
        sendLevelUpMessage: { type: Boolean, default: false },
        levelUpRoles: [{
            level: { type: Number },
            roleId: { type: String  }
        }],
        levelUpMessage: {
            classic: {
                send: { type: Boolean, default: false },
                content: { type: String, default: "" }
            },
            embed: {
                send: { type: Boolean, default: true },
                title: { type: String, default: "" },
                description: { type: String, default: "" },
                color: { type: String, default: "" },
                timestamp: { type: Boolean, default: false },
                footer: {
                    text: { type: String, default: "" },
                    iconUrl: { type: String, default: "" }
                }
            }
        },
        stackRoles: { type: Boolean, default: false },
        xpDrops: {
            minimalXpDrops: { type: Number, default: 5 },
            maximalXpDrops: { type: Number, default: 10 },
            requiredXpSmallAmount: { type: Number, default: 100 },
            requiredXpLargeAmount: { type: Number, default: 200 },
        }
    },
    MessageLogs: {
        deleted: {
            isEnabled: { type: Boolean, default: false },
            channelId: { type: String, default: "" },
            logMessage: {
                classic: {
                    send: { type: Boolean, default: false },
                    content: { type: String, default: "" }
                },
                embed: {
                    send: { type: Boolean, default: true },
                    title: { type: String, default: "" },
                    description: { type: String, default: "" },
                    color: { type: String, default: "" },
                    timestamp: { type: Boolean, default: false },
                    footer: {
                        text: { type: String, default: "" },
                        iconUrl: { type: String, default: "" }
                    }
                }
            }
        },
        edited: {
            isEnabled: { type: Boolean, default: false },
            channelId: { type: String, default: "" },
            logMessage: {
                classic: {
                    send: { type: Boolean, default: false },
                    content: { type: String, default: "" }
                },
                embed: {
                    send: { type: Boolean, default: true },
                    title: { type: String, default: "" },
                    description: { type: String, default: "" },
                    color: { type: String, default: "" },
                    timestamp: { type: Boolean, default: false },
                    footer: {
                        text: { type: String, default: "" },
                        iconUrl: { type: String, default: "" }
                    }
                }
            }
        }
    },
    Roles: {
        whitelistedRoleId: { type: String, default: "" },
        staffRoles: [{ type: String  }]
    },
    ServerStats: {
        channels: [
            {
                channelId: { type: String },
                channelName: { type: String },
                track: { type: String },
            }
        ],
        isEnabled: { type: Boolean, default: false }
    },
    Tickets: {
        tvorbaTicketuModal: {
            title: { type: String, default: "" },
            label: { type: String, default: "" },
            style: { type: Number, default: 0 },
            minLength: { type: Number, default: 0 },
            maxLength: { type: Number, default: 0 },
        },
        currentTicketIndex: { type: Number, default: 0 },
        ticketCategoryId: { type: String, default: "" },
        supportRoles: { type: Array, default: [] },
        ticketChannelName: { type: String, default: "" },
        ticketCreatedMessage: {
            classic: {
                send: { type: Boolean, default: false },
                content: { type: String, default: "" }
            },
            embed: {
                send: { type: Boolean, default: true },
                title: { type: String, default: "" },
                description: { type: String, default: "" },
                color: { type: String, default: "" },
                timestamp: { type: Boolean, default: false },
                footer: {
                    text: { type: String, default: "" },
                    iconUrl: { type: String, default: "" }
                }
            }
        },
        validCategories: [
            { name: { type: String }, id: { type: String } }
        ]
    },
    VoicePlayer: {
        isEnabled: { type: Boolean, default: false },
        joinChannelId: { type: String, default: "" }
    },
    Welcomer: {
        isEnabled: { type: Boolean, default: false },
        sendWelcomeMessage: { type: Boolean, default: false },
        welcomeMessageChannel: { type: String, default: "" },
        sendLeaveMessage: { type: Boolean, default: false },
        leaveMessageChannel: { type: String, default: "" },
        joinMessage: {
            classic: {
                send: { type: Boolean, default: false },
                content: { type: String, default: "" }
            },
            embed: {
                send: { type: Boolean, default: false },
                title: { type: String, default: "" },
                description: { type: String, default: "" },
                color: { type: String, default: "" },
                timestamp: { type: Boolean, default: false },
                footer: {
                    text: { type: String, default: "" },
                    iconUrl: { type: String, default: "" }
                }
            }
        },
        addRoleToMember: { type: Boolean, default: false },
        addRoleId: { type: String, default: "" }
    }
})

export const ConfigSchema = mongoose.model("Config", Config)