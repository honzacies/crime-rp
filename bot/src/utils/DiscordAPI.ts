import axios from 'axios';
import crypto from "node:crypto";
import UAParser from 'ua-parser-js';
import Config from "../../Config.json"
import { GetWebsiteUser } from '../managers/WebsiteUserManager';

interface AccessTokenResponse {
    access_token: string,
    token_type: string,
    expires_in: number,
    refresh_token: string,
    scope: string,
    isTokenNotPresent: boolean
}

export default class Discord {
    public ValidStates: Map<string, any>

    constructor() {
        this.ValidStates = new Map<string, any>()
    }

    async GenerateAuthorizationURL(headers: any, ipAddress: string) {
        const AuthorizeUrl = "https://discord.com/oauth2/authorize"

        const ResponseType = 'code'
        const Scope = "identify+guilds.join+email"
        const State = crypto.randomBytes(6).toString("hex")
        const parsedUA = UAParser.UAParser(headers["user-agent"])

        this.ValidStates.set(State, {
            valid: true,
            stateHash: crypto.createHash("sha256").update(State).digest("hex"),
            ip: ipAddress,
            originalUA: headers["user-agent"],
            redirectTo: headers["referer"] || "/",
            browser: {
                name: `${parsedUA.browser.name}`,
                version: `${parsedUA.browser.version}`,
            },
            os: {
                name: `${parsedUA.os.name}`,
                version: `${parsedUA.os.version}`
            },
        })

        return `${AuthorizeUrl}?client_id=${Config.AuthorizeDiscordClientId}&response_type=${ResponseType}&redirect_uri=${Config.AuthorizeRedirectUrl}&scope=${Scope}&state=${State}`
    }

    async CheckAuthorization(Code: string, State: string) {
        if (!this.ValidStates.get(State)) {
            return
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
            // @ts-ignore
            return { ...response.data, isTokenNotPresent: false } as AccessTokenResponse;
        } catch (error) {
            return { access_token: null, token_type: null, expires_in: null, refresh_token: null, scope: null, isTokenNotPresent: true }
        }
    }

    async GetUserFromAuthorization(Authorization: AccessTokenResponse) {
        if (Authorization.access_token === null) {
            return undefined
        } else {
            try {
                const response = await axios.get(`https://discord.com/api/v10/users/@me`, {
                    headers: {
                        "Authorization": `Bearer ${Authorization.access_token}`,
                        "Content-Type": `application/json`
                    }
                })
                const body = response.data as any

                return body
            } catch (e) {
                return undefined
            }
        }
    }

    async SetStateAsUsed(State: string) {
        const OldStateInfo = this.ValidStates.get(State)

        const NewStateInfo = {
            valid: false,
            stateHash: OldStateInfo?.stateHash || "",
            ip: OldStateInfo?.ip || "",
            originalUA: OldStateInfo?.originalUA || "",
            redirectTo: OldStateInfo?.redirectTo || "",
            browser: { name: `${OldStateInfo?.browser.name}`, version: `${OldStateInfo?.browser}` },
            os: { name: `${OldStateInfo?.os.name}`, version: `${OldStateInfo?.os.version}` }
        }

        this.ValidStates.set(State, NewStateInfo)

        return NewStateInfo
    }

    async FindUserInDatabase(UserId: string) {
        const User = await GetWebsiteUser(UserId)
        return User || undefined
    }
}

