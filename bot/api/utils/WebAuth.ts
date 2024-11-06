import {DiscordValidStates, Express} from "../classes/Server"
import {randomBytes} from "node:crypto"
import axios from "axios"
import {UserSchema} from "../../database/UserSchemas"
import SteamAuth from "node-steam-openid"

interface HandleTypes {
    Code: string,
    State: HandleState | null,
    Response: Express.Response
}

interface HandleState {
    valid: boolean,
    state: string,
    status: string,
    details: any
}

interface HandleRequestSuccess {
    access_token: string,
    token_type: string,
    expires_in: number,
    refresh_token: string,
    scope: string
}

export interface UserData {
    id: string,
    username: string,
    avatar: string,
    discriminator: string,
    public_flags: number,
    flags: number,
    banner: string,
    accent_color: number,
    global_name: string,
    avatar_decoration_data: null,
    banner_color: string,
    clan: null,
    mfa_enabled: boolean,
    locale: string,
    premium_type: string,
    email: string,
    verified: boolean
}

const AuthorizeURL = "https://discord.com/oauth2/authorize"
const ClientId = "1288505113131876395"
const ClientSecret = "151cyEyRzcvO9RmB-09vOHAe_03NKnaW"
const RedirectURI = "http://localhost:3000/api/HandleDiscordAuth"

export async function GenerateAuthURL() {
    const ResponseType = "code"
    const Scope = "identify+guilds.join+email"
    const State = randomBytes(4).toString("hex")

    DiscordValidStates.set(State, { valid: true, state: State, status: "pending", details: null })

    setTimeout(() => {
        DiscordValidStates.delete(State)
    }, 15 * 60 * 1000)

    return `${AuthorizeURL}?client_id=${ClientId}&response_type=${ResponseType}&redirect_uri=${RedirectURI}&scope=${Scope}&state=${State}`
}

export async function HandleDiscordAuth({ Code, State, Response }: HandleTypes) {
    if (State === null) return

    axios.post(`https://discord.com/api/v10/oauth2/token`, {
        "grant_type": "authorization_code",
        "code": Code,
        "redirect_uri": RedirectURI
    }, {
        headers: {
            "Content-Type": "application/x-www-form-urlencoded",
            Authorization: 'Basic ' + btoa(`${ClientId}:${ClientSecret}`)
        },
    }).then((Request) => {
        const Body = Request.data as HandleRequestSuccess

        if (Body) {
            axios.get(`https://discord.com/api/v10/users/@me`, {
                method: "GET",
                headers: {
                    "Authorization": `Bearer ${Body.access_token}`,
                    "Content-Type": `application/json`
                }
            }).then(async (User) => {
                const CurrentDate = new Date()
                DiscordValidStates.delete(State.state)
                const UserData = User.data as UserData
                const AccessToken = randomBytes(16).toString("hex")
                const AccessTokenSecond = randomBytes(16).toString("hex")

                // pokud neni uzivatel v db
                const DoesUserExist = await UserSchema.findOne({ userId: UserData.id })

                if (!DoesUserExist) {
                    return Response.send({ error: `ERROR_USER_MUST_JOIN` })
                }

                // pokud uz ma uzivatel propojeny ucet
                if (DoesUserExist?.web?.connected === true) {
                    return Response.send({ AccessToken: DoesUserExist.web.userAccessToken })
                } else {
                    const AuthorizedAt = new Date()
                    // zapiseme si data o uzivateli zde
                    await UserSchema.findOneAndUpdate({ userId: UserData.id }, {
                        $set: {
                            web: {
                                connected: true,
                                discordRefreshToken: `${Body.refresh_token}`,
                                discordAuthorizedAt: AuthorizedAt,
                                steamUserData: "none",
                                usedInvite: {
                                    state: State.state,
                                    usedAt: CurrentDate
                                },
                                userAccessToken: `${AccessToken}_${AccessTokenSecond}`
                            }
                        }
                    })

                    Response.send({ accessToken: `${AccessToken}_${AccessTokenSecond}` })
                }
            })
        } else {
            return Response.send({ error: `UNKNOWN_ERROR` })
        }
    }).catch(e => {
        DiscordValidStates.set(State.state, { valid: State.valid, state: State.state, status: "error_during_handle", details: null })

        if (e) {
            Response.status(500)
        }
    })
}

const Steam = new SteamAuth({
    realm: "http://localhost:3000",
    returnUrl: "http://localhost:3000/api/HandleSteamAuth",
    apiKey: "C87BD8EECDA58DB9305E9D8A4ABAD03C"
})

export async function GenerateSteamAuthURL() {
    return await Steam.getRedirectUrl()
}

export async function AuthorizeSteamAuth(Request: Express.Request | object) {
    return await Steam.authenticate(Request)
}