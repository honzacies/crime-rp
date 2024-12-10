import { UserSchema } from "../../database/UserSchemas";
import { Config, Discord } from "../../Index";
import { Express, ExpressServer } from "../classes/Server";
import { getCookieFromSrc } from "../utils/CookieManager"
import {EncryptData} from "../utils/Encryption";
import {IdentifyDeviceId} from "../utils/ClientCredentialsManager";

const RequestUserData = async () => {
    // @ts-ignore
    ExpressServer.get("/RequestUserData", async (Request: Express.Request, Response: Express.Response) => {
        const RequestCookie = Request.headers.cookie;
        const DeviceId = Request.headers.authorization || ""
        const AtobDeviceId = atob(DeviceId)

        if(!DeviceId || !RequestCookie || getCookieFromSrc("UAT", `${RequestCookie}`) === null) {
            return Response.status(400).send({
                error: {
                    message: "400 Bad Request",
                    text: `Váš klient odeslal podezřelý požadavek, který náš server nemohl zpracovat.`,
                    action: "None"
                }
            })
        }

        const UserData = await UserSchema.findOne({ "web.userAccessToken": getCookieFromSrc("UAT", `${RequestCookie}`) })
        if(UserData && UserData.guildId) {
            const GuildMember = Discord.guilds.cache.get(UserData.guildId)?.members.cache.get(UserData.userId)
            const Device = await IdentifyDeviceId(AtobDeviceId.split(":")[0])

            if(Device.deviceIdentified && Device.privateKey) {
                const Key = Device.privateKey

                const toSend = await EncryptData(JSON.stringify({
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
                }), Key)

                Response.send(toSend);
            } else {
                Response.status(401).send({
                    error: {
                        message: "401 Unauthorized",
                        text: `Nepodařilo se nám identifikovat vaše zařízení, budete proto odhlášeni.`,
                        action: "ForceLogOut"
                    }
                })
            }
        } else {
            Response.status(404)
            return
        }
    })
}

export default RequestUserData;