import { UserSchema } from "../../database/UserSchemas";
import { Config, Discord } from "../../Index";
import { Express, ExpressServer } from "../classes/Server";
import { getCookieFromSrc } from "../utils/CookieManager"
import {EncryptData} from "../utils/Encryption";

const RequestUserData = async () => {
    ExpressServer.get("/RequestUserData", async (Request: Express.Request, Response: Express.Response) => {
        const RequestCookie = Request.headers.cookie;

        const UserData = await UserSchema.findOne({ "web.userAccessToken": getCookieFromSrc("UAT", `${RequestCookie}`) })
        if(UserData && UserData.guildId) {
            const GuildMember = Discord.guilds.cache.get(UserData.guildId)?.members.cache.get(UserData.userId)
            Response.send({
                userInfo: {
                    avatar: GuildMember?.displayAvatarURL({ forceStatic: false, size: 64 }),
                    displayName: GuildMember?.displayName,
                    username: GuildMember?.user.username,
                    displayHexColor: GuildMember?.user.hexAccentColor || "#0d0d0d"
                },
                permissions: {
                    isDeveloper: Config.ClientInfo.DeveloperId === UserData.userId,
                    viewDashboard: UserData?.web?.permissions?.viewDashboard
                },
                isSteamLinked: !!UserData.web?.steamUserData?.authorizedAt
            })
        } else {
            Response.status(404)
            return
        }
    })
}

export default RequestUserData;