import {DiscordValidStates, Express} from "../classes/Server"
import {randomBytes} from "node:crypto"
import axios from "axios"
import {UserSchema} from "../../database/UserSchemas"
import SteamAuth from "node-steam-openid"
import {Config, Discord} from "../../Index";
import {AssignDeviceToUser, IdentifyClientSecretKey, IdentifyDeviceId} from "./ClientCredentialsManager";
import {EncryptData} from "./Encryption";

interface HandleTypes {
    Code: string,
    State: HandleState | null,
    Response: Express.Response,
}

interface HandleState {
    valid: boolean,
    state: string,
    status: string,
    details: any,
    deviceId: string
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
const ClientId = Config.ClientInfo.ClientId
const ClientSecret = Config.ClientInfo.ClientSecret
const RedirectURI = "https://crimeroleplay.cz/api/HandleDiscordAuth"

export async function GenerateAuthURL(DeviceId: string) {
    const ResponseType = "code"
    const Scope = "identify+guilds.join+email"
    const State = randomBytes(4).toString("hex")

    DiscordValidStates.set(State, { valid: true, state: State, status: "pending", details: null, deviceId: DeviceId })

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

                    const DeviceId = State.deviceId

                    const IdentifiedDevice = await IdentifyDeviceId(DeviceId)

                    if(IdentifiedDevice.deviceIdentified && IdentifiedDevice.deviceId) {
                        await AssignDeviceToUser(UserData.id, IdentifiedDevice.deviceId)

                        const ToSend = await EncryptData(JSON.stringify({ accessToken: `${AccessToken}_${AccessTokenSecond}` }), DeviceId)

                        Response.status(200).send(ToSend)
                    } else {
                        return Response.status(400).send({ error: "Illegal request (user not identified)"})
                    }
                }
            })
        } else {
            return Response.send({ error: `UNKNOWN_ERROR` })
        }
    }).catch(e => {
        DiscordValidStates.set(State.state, { valid: State.valid, state: State.state, status: "error_during_handle", details: null, deviceId: State.deviceId })

        if (e) {
            Response.status(500)
        }
    })
}

const Steam = new SteamAuth({
    realm: "https://www.crimeroleplay.cz/",
    returnUrl: "https://www.crimeroleplay.cz/api/HandleSteamAuth",
    apiKey: Config.ClientInfo.SteamApiKey
})

export async function GenerateSteamAuthURL() {
    return await Steam.getRedirectUrl()
}

export async function AuthorizeSteamAuth(Request: Express.Request | object) {
    return await Steam.authenticate(Request)
}