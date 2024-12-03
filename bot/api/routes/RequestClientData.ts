import { UserSchema } from "../../database/UserSchemas";
import { Discord, Console } from "../../Index";
import { Express, ExpressServer } from "../classes/Server";
import Package from "../../package.json"
import ms from "ms";
import {SessionSchema} from "../database/SessionSchema";
import {getCookieFromSrc} from "../utils/CookieManager";
import {EncryptData} from "../utils/Encryption";

const RequestClientData = async () => {
    ExpressServer.get("/RequestClientData", async (Request: Express.Request, Response: Express.Response) => {
        if(!Request.headers.cookie) {
            Response.status(401).send()
            return
        }

        const getMemoryUsage = () => {
            const formatBytes = (bytes: number, decimals = 2) => {
                if (bytes === 0) return '0 Bytes';
                const k = 1024;
                const dm = decimals < 0 ? 0 : decimals;
                const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB'];
                const i = Math.floor(Math.log(bytes) / Math.log(k));
                return parseFloat((bytes / Math.pow(k, i)).toFixed(dm)) + ' ' + sizes[i];
            };

            const memoryUsage = process.memoryUsage();
            return {
                rss: formatBytes(memoryUsage.rss),
                heapTotal: formatBytes(memoryUsage.heapTotal),
                heapUsed: formatBytes(memoryUsage.heapUsed),
                external: formatBytes(memoryUsage.external),
                arrayBuffers: formatBytes(memoryUsage.arrayBuffers)
            };
        };

        const MemoryUsage = getMemoryUsage()
        const SessionData = await SessionSchema.findOne({ "sessionToken": getCookieFromSrc("sId", Request.headers.cookie) })

        if(SessionData) {
            const UserData = await UserSchema.findOne({ userId: SessionData.ownerId })
            if(UserData) {
                if(!UserData?.web?.permissions?.viewClientSettings) {
                    Response.status(403).send({
                        message: `Nemáš oprávnění.`
                    })
                    return
                }

                Response.status(200).send({
                    clientStatus: {
                        uptime: ms(Discord.uptime !== null ? Discord.uptime : 0, { long: false }),
                        apiVersion: `${Package.version}`,
                        discordJsVersion: `discord.js${Package.dependencies["discord.js"]}`,
                        creator: `${Package.author}`,
                        ramUsage: `${MemoryUsage.heapUsed} / ${MemoryUsage.heapTotal}`
                    },
                    console: {
                        messages: Console.MessagesArray.slice(-10)
                    }
                })
            } else {
                Response.status(401).send()
            }
        } else {
            Response.status(403).send()
            return
        }
    })
}

export default RequestClientData;