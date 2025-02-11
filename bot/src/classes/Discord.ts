"use strict";
import * as Discord from "discord.js";
import { Config, Logger } from "../Index";
import { readdirSync } from "fs";
import * as path from "path";
import { UAParser } from "ua-parser-js";
import axios from "axios";
import crypto from "crypto"

interface AccessTokenResponse {
    access_token: string,
    token_type: string,
    expires_in: number,
    refresh_token: string,
    scope: string,
    isTokenNotPresent: boolean
}

interface StateResponse {
    valid: boolean,
    state: string,
    stateHash: string,
    ip: string,
    originalUA: string,
    redirectTo: string,
    browser: {
        name: string,
        version: string
    },
    os: {
        name: string,
        version: string
    }
}

class Client extends Discord.Client {
    public Commands: Map<string, any>;
    public Invites: Map<string, any>;
    public Mentions: Map<string, any>;
    public AntiSpam: Map<string, any>;
    public ValidStates: Map<string, StateResponse>;

    constructor() {
        super({
            intents: [
                Discord.GatewayIntentBits.Guilds,
                Discord.GatewayIntentBits.GuildMembers,
                Discord.GatewayIntentBits.GuildModeration,
                Discord.GatewayIntentBits.GuildMessages,
                Discord.GatewayIntentBits.GuildMessageReactions,
                Discord.GatewayIntentBits.GuildExpressions,
                Discord.GatewayIntentBits.GuildIntegrations,
                Discord.GatewayIntentBits.GuildWebhooks,
                Discord.GatewayIntentBits.GuildInvites,
                Discord.GatewayIntentBits.GuildVoiceStates,
                Discord.GatewayIntentBits.GuildPresences,
                Discord.GatewayIntentBits.GuildMessages,
                Discord.GatewayIntentBits.GuildMessageReactions,
                Discord.GatewayIntentBits.GuildMessageTyping,
                Discord.GatewayIntentBits.DirectMessages,
                Discord.GatewayIntentBits.DirectMessageReactions,
                Discord.GatewayIntentBits.DirectMessageTyping,
                Discord.GatewayIntentBits.MessageContent
            ]
        });
        this.Commands = new Map();
        this.Invites = new Map();
        this.Mentions = new Map();
        this.AntiSpam = new Map();
        this.ValidStates = new Map();
    }

    public async Connect(): Promise<Client> {
        return new Promise((Resolve, Reject) => {
            Logger.Log(`Discord`, `Přihlašuji se k Discord API...`, `info`, 69)
            this.login(Config.DiscordClientToken)
                .then(() => {
                    Resolve(this);
                })
                .catch(e => {
                    if (e) {
                        Logger.Log(`Discord`, `Chyba při přihlašování na Discord: ${e}`, `error`, 69)
                        Reject(e);
                    }
                });
        });
    }

    public async LoadEvents() {
        const EventsDirectory = await readdirSync(path.join(__dirname, "..", "discord", "events"))

        for (const EventFilePath of EventsDirectory) {
            const EventFile = require("../discord/events/" + EventFilePath)

            try {
                EventFile.default()
                Logger.Log(`Discord`, `Event načten: \x1b[38;5;105m${EventFilePath}\x1b[38;5;69m`, `info`, 69)
            } catch (e) {
                if (e) {
                    Logger.Log(`Discord`, `Event \x1b[38;5;105m${EventFilePath}\x1b[38;5;69m hodil chybu: ${e}`, `error`, 69)
                }
            }
        }
    }

    public async LoadCommands() {
        const CommandsDirectory = await readdirSync(path.join(__dirname, "..", "discord", "commands"))

        for (const CommandFilePath of CommandsDirectory) {
            const CommandFile = require("../discord/commands/" + CommandFilePath)

            try {
                this.Commands.set(CommandFile.name, CommandFile)
                console.log(`Příkaz ${CommandFilePath} načten`)
            } catch (e) {
                if (e) {
                    console.log(`Příkaz ${CommandFilePath} hodil chybu: ${e}`)
                }
            }
        }
    }

    public async GenerateAuthorizationURL(RequestHeaders: any, RequestIPAddress: string) {
        const AuthorizeUrl = "https://discord.com/oauth2/authorize"

        const ResponseType = 'code'
        const Scope = "identify+guilds.join+email"
        const State = crypto.randomBytes(6).toString("hex")
        const parsedUA = UAParser(RequestHeaders["user-agent"])

        Logger.Log(`Discord`, `GenerateAuthorizationURL: generated url with state ${State}`, `debug`, 69)
        this.ValidStates.set(State, {
            valid: true,
            stateHash: crypto.createHash("sha256").update(State).digest("hex"),
            state: State,
            ip: RequestIPAddress,
            originalUA: RequestHeaders["user-agent"],
            redirectTo: RequestHeaders["referer"] || "/",
            browser: {
                name: `${parsedUA.browser.name}`,
                version: `${parsedUA.browser.version}`,
            },
            os: {
                name: `${parsedUA.os.name}`,
                version: `${parsedUA.os.version}`
            },
        })

        setTimeout(() => {
            this.ValidStates.delete(State)
        }, 15 * 60000)

        return `${AuthorizeUrl}?client_id=${Config.AuthorizeDiscordClientId}&response_type=${ResponseType}&redirect_uri=${Config.AuthorizeRedirectUrl}&scope=${Scope}&state=${State}`
    }

    public async CheckAuthorization(Code: string, State: string) {
        if (!this.ValidStates.get(State)) {
            return Logger.Log(`Discord`, `CheckAuthorization: State ${State} not found`, `debug`, 69)
        }

        const tokenUrl = 'https://discord.com/api/oauth2/token';

        try {
            const response = await axios.post(tokenUrl, {
                "grant_type": "authorization_code",
                "code": Code,
                "redirect_uri": Config.AuthorizeRedirectUrl
            }, {
                headers: {
                    "Content-Type": "application/x-www-form-urlencoded",
                    Authorization: 'Basic ' + btoa(`${Config.AuthorizeDiscordClientId}:${Config.AuthorizeDiscordClientSecret}`)
                },
            });
            Logger.Log(`Discord`, `CheckAuthorization: Received token data`, `debug`, 69)
            // @ts-ignore
            return { ...response.data, isTokenNotPresent: false } as AccessTokenResponse;
        } catch (error) {
            Logger.Log(`Discord`, `CheckAuthorization: ${error}`, `error`, 69)
            return { access_token: null, token_type: null, expires_in: null, refresh_token: null, scope: null, isTokenNotPresent: true }
        }
    }

    public async GetUserFromAuthorization(Authorization: AccessTokenResponse) {
        if (Authorization.access_token === null) {
            return undefined
        } else {
            try {
                const DiscordAPIRequest = await axios.get(`https://discord.com/api/v10/users/@me`, {
                    headers: {
                        "Authorization": `Bearer ${Authorization.access_token}`,
                        "Content-Type": `application/json`
                    }
                })
                const RequestBody = DiscordAPIRequest.data as ResponseFromDiscord
                Logger.Log(`Discord`, `GetUserFromAuthorization: Received user data for ${RequestBody.id}`, `debug`, 69)

                return RequestBody
            } catch (e) {
                return undefined
            }
        }
    }

    public async SetStateAsUsed(State: string): Promise<StateResponse | undefined> {
        const OldStateInfo = this.ValidStates.get(State)
        if (OldStateInfo) {
            OldStateInfo.valid = false
            this.ValidStates.set(State, OldStateInfo)
        }

        return OldStateInfo
    }
}

interface ResponseFromDiscord {
    discordAuthRejected: boolean,
    reason?: string,
    actions?: {
        redirect: boolean
    },
    id: string,
    username: string,
    avatar: string | null,
    discriminator: string,
    public_flags: number,
    flags: number,
    banner: string | null,
    accent_color: number | null,
    global_name: string | null,
    avatar_decoration_data: string | null,
    banner_color: string | null,
    clan: string | null,
    primary_guild: string | null,
    mfa_enabled: boolean,
    locale: string,
    premium_type: number,
    email: string,
    verified: boolean
}

export default Client;
