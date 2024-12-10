import { IdentifyDeviceId } from "../utils/ClientCredentialsManager";
import { Express } from "../classes/Server";
import {EncryptData} from "../utils/Encryption";
import {UserSchema} from "../../database/UserSchemas";
import {getCookieFromSrc} from "../utils/CookieManager";
import {Config, Discord} from "../../Index";

interface RequestUserDataBody {
    e: string;
    uat: string;
}

const RequestUserData = async (Parsed: RequestUserDataBody, Request: Express.Request, Response: Express.Response) => {
    const DeviceId = Request.headers.authorization;

    // Validate device ID format
    if (!DeviceId || !Parsed.e || !Parsed.uat) {
        return Response.status(400).send({
            error: {
                meaning: "400 Bad Request",
                text: "Tvůj klient odeslal nesprávný požadavek."
            }
        })
    }

    // Decode device ID and split into UUID and device info (omitted in this case)
    const UUID = DeviceId.split(":")[0];

    // Identify device and generate auth URL
    const DeviceInfo = await IdentifyDeviceId(UUID);

    if (DeviceInfo.deviceIdentified && DeviceInfo.privateKey) {
        const UserData = await UserSchema.findOne({ "web.userAccessToken": Parsed.uat })

        if(UserData) {
            const GuildMember = Discord.guilds.cache.get(UserData.guildId)?.members.cache.get(UserData.userId)

            if(!GuildMember) {
                const Encrypted = await EncryptData(JSON.stringify({
                    isDiscordGuildJoined: false,
                    userInfo: {
                        empty: true
                    }
                }), DeviceInfo.privateKey)
                Response.status(200).send({ iv: Encrypted.iv, data: Encrypted.data });
                return
            } else {
                const Encrypted = await EncryptData(JSON.stringify({
                    isDiscordGuildJoined: true,
                    userInfo: {
                        empty: false,
                        avatar: GuildMember?.displayAvatarURL({ forceStatic: false, size: 128 }),
                        displayName: GuildMember?.displayName,
                        username: GuildMember?.user.username,
                    },
                    permissions: {
                        isDeveloper: Config.ClientInfo.DeveloperId === UserData.userId,
                        viewDashboard: UserData?.web?.permissions?.viewDashboard,
                    },
                    isSteamLinked: !!UserData.web?.steamUserData?.authorizedAt
                }), DeviceInfo.privateKey)
                Response.status(200).send({ iv: Encrypted.iv, data: Encrypted.data });
                return
            }
        } else {
            return Response.status(401).send({
                error: {
                    meaning: "401 Unauthorized",
                    text: "Tvůj klient se nedokázal ověřit."
                }
            })
        }
    } else {
        return Response.status(400).send({
            error: {
                meaning: "400 Bad Request",
                text: "Tvůj klient odeslal nesprávný požadavek."
            }
        })
    }
};

export default RequestUserData;