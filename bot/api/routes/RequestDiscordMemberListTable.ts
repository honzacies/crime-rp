import { UserSchema } from "../../database/UserSchemas";
import { Discord, Console } from "../../Index";
import { Express, ExpressServer } from "../classes/Server";
import Package from "../../package.json"
import ms from "ms";
import {SessionSchema} from "../database/SessionSchema";
import {GuildMember} from "discord.js";
import moment from "moment";
import {EncryptData} from "../utils/Encryption";
import {getCookieFromSrc} from "../utils/CookieManager";

const RequestClientData = async () => {
    ExpressServer.post("/RequestDiscordMemberListTable", async (Request: Express.Request, Response: Express.Response) => {
        if(!Request.headers.cookie) {
            Response.status(401).send()
            return
        }

        const SessionData = await SessionSchema.findOne({ "sessionToken": getCookieFromSrc("sId", Request.headers.cookie) })

        if(SessionData) {
            const UserData = await UserSchema.findOne({ userId: SessionData.ownerId })
            if(UserData) {
                if(!UserData?.web?.permissions?.viewDiscordMembers) {
                    Response.status(403).send({
                        message: `Nemáš oprávnění.`
                    })
                    return
                }

                const GuildMembers = Discord.guilds.cache.get(UserData.guildId)?.members.cache

                if(GuildMembers) {
                    Response.status(200).send({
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
                    Response.status(200).send({
                        list: []
                    })
                }
            } else {

            }
        } else {
            Response.status(401).send()
            return
        }
    })
}

export default RequestClientData;