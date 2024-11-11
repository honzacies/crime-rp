import { UserSchema } from "../../database/UserSchemas";
import { Discord, Console } from "../../Index";
import { Express, ExpressServer } from "../classes/Server";
import Package from "../../package.json"
import ms from "ms";
import {SessionSchema} from "../database/SessionSchema";
import {GuildMember} from "discord.js";
import moment from "moment";

const RequestClientData = async () => {
    ExpressServer.post("/RequestDiscordMemberListTable", async (Request: Express.Request, Response: Express.Response) => {
        if(!Request.body.sId) {
            Response.status(401)
            return
        }

        const SessionData = await SessionSchema.findOne({ "sessionToken": Request.body.sId })

        if(SessionData) {
            const UserData = await UserSchema.findOne({ userId: SessionData.ownerId })
            if(UserData) {
                if(!UserData?.web?.permissions?.viewDiscordMembers) {
                    Response.status(403)
                    return
                }

                const GuildMembers = Discord.guilds.cache.get(UserData.guildId)?.members.cache

                if(GuildMembers) {
                    Response.send({
                        list: GuildMembers.map((Member: GuildMember) => ({
                            username: Member.user.username,
                            displayName: Member.displayName,
                            id: Member.id,
                            avatar: Member.user.displayAvatarURL({ forceStatic: false }),
                            roles: Member.roles.cache.map((Role) => ({ color: Role.hexColor, name: Role.name })),
                            joinedAt: moment(Member.joinedAt).format("DD/MM/YYYY HH:mm:ss"),
                            createdAt: moment(Member.user.createdAt).format("DD/MM/YYYY HH:mm:ss")
                        }))
                    })
                } else {
                    return
                }
            } else {

            }
        } else {
            Response.status(404)
            return
        }
    })
}

export default RequestClientData;