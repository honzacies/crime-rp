import { UserSchema } from "../../database/UserSchemas";
import { Config, Discord } from "../../Index";
import { Express, ExpressServer } from "../classes/Server";

const RequestUserData = async () => {
    ExpressServer.post("/RequestUserData", async (Request: Express.Request, Response: Express.Response) => {
        if(!Request.body.token) {
           Response.status(401)
           return
        }

        const UserData = await UserSchema.findOne({ "web.userAccessToken": Request.body.token })
        if(UserData) {
            const GuildMember = Discord.guilds.cache.get(UserData.guildId)?.members.cache.get(UserData.userId)
            Response.send({
                userInfo: {
                    avatar: GuildMember?.displayAvatarURL({ forceStatic: false, size: 64 }),
                    displayName: GuildMember?.displayName,
                    username: GuildMember?.user.username,
                    displayHexColor: GuildMember?.user.hexAccentColor || "#0d0d0d"
                },
                permissions: {
                    isDeveloper: Config.ClientInfo.DeveloperId === UserData.userId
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