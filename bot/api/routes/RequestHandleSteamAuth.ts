import { UserSchema } from "../../database/UserSchemas";
import { Express, ExpressServer } from "../classes/Server";
import { AuthorizeSteamAuth } from "../utils/WebAuth";
import {EncryptData} from "../utils/Encryption";
import {getCookieFromSrc} from "../utils/CookieManager";

interface SteamUserData {
    _json : {
        steamid : string,
        communityvisibilitystate: number,
        profilestate: number,
        personaname: string,
        commentpermission: number,
        profileurl: string,
        avatar: string,
        avatarmedium: string,
        avatarfull: string,
        avatarhash: string,
        lastlogoff: number,
        personastate: number,
        realname: string,
        primaryclanid: string,
        timecreated: string,
        personastateflags: string,
        loccountrycode: string,
        locstatecode: string,
        loccityid: number
    },
    steamid: string,
    username: string,
    name: string,
    profile: string,
    avatar: {
        small: string,
        medium: string,
        large: string
    }
}

const RequestHandleSteamLink = async () => {
    ExpressServer.get("/RequestHandleSteamLink", async (Request: Express.Request, Response: Express.Response) => {
        if (Request.headers.cookie) {
            const User = await UserSchema.findOne({ "web.userAccessToken": getCookieFromSrc("UAT", Request.headers.cookie) })

            if (User) {
                const SteamUser = await AuthorizeSteamAuth(Request) as SteamUserData
                const AuthorizedDate = new Date()

                await UserSchema.findOneAndUpdate({
                    "web.userAccessToken" : getCookieFromSrc("UAT", Request.headers.cookie)
                }, {
                    "$set": {
                        "web.steamUserData" : {
                            authorizedAt: AuthorizedDate,
                            steamId: SteamUser.steamid,
                            username: SteamUser.username,
                            profileUrl: SteamUser.profile,
                            avatar: SteamUser.avatar.large,
                            location: SteamUser._json.loccountrycode
                        }
                    }
                })

                Response.send(SteamUser)
            } else {
                Response.status(401).send()
            }
        } else {
            Response.status(401).send()
        }
    })
}

export default RequestHandleSteamLink;