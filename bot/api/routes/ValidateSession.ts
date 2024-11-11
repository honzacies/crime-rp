import {Express, ExpressServer, ServerSessions} from "../classes/Server";
import {SessionSchema} from "../database/SessionSchema";
import {UserSchema} from "../../database/UserSchemas";
import Session from "../classes/Session";
import {Discord, SQL} from "../../Index";
import {RowDataPacket} from "mysql2/promise";

const extractCookieValue = (cookieString: string, cookieName: string): string | null => {
    const cookies = cookieString.split('; ');
    for (const cookie of cookies) {
        const [name, value] = cookie.split('=');
        if (name === cookieName) {
            return value;
        }
    }
    return null;
};

const ValidateSession = async () => {
    ExpressServer.post("/ValidateSession", async (Request: Express.Request, Response: Express.Response): Promise<void> => {
        if (!Request.headers.cookie) {
            Response.status(401)
            return
        }

        // zkontrolujeme jestli mame vubec platneho uzivatele pro jistotu
        const UserData = await UserSchema.findOne({"web.userAccessToken": extractCookieValue(Request.headers.cookie, "UAT")})
        if (!UserData) {
            Response.status(401).send({response: "no user data"})
            return
        }

        // pokud najdeme session v db, tak tento session nacteme do pameti
        const SessionData = await SessionSchema.findOne({"sessionToken": extractCookieValue(Request.headers.cookie, "sId")})

        if (SessionData) {
            const ExistingSession = ServerSessions.get(SessionData.sessionId || "")

            if (UserData.userId !== SessionData.ownerId) {
                if (ExistingSession) {
                    Response.status(401)
                    return
                }
            }

            // pokud mame session v db, ale nemame ho v pameti, vytvorime si ho
            if (!ExistingSession) {
                const NewSession = new Session({
                    OwnerId: UserData.userId,
                    DeviceInfo: {
                        Browser: SessionData.deviceInfo?.browser || "",
                        OS: SessionData.deviceInfo?.os || "",
                        DeviceType: SessionData.deviceInfo?.deviceType || "",
                        IpAddress: SessionData.deviceInfo?.ipAddress || ""
                    },
                    SessionToken: Request.body.sessionToken,
                    Logins: [{
                        time: new Date()
                    }],
                    FirstLoginTime: new Date(),
                    LatestLoginTime: new Date()
                }, false);
                NewSession.HandleSessionLogin(true)

                const GuildMember = Discord.guilds.cache.get(UserData.guildId)?.members.cache.get(UserData.userId)

                const JSON = {
                    discord: {
                        avatar: GuildMember?.displayAvatarURL({forceStatic: false, size: 64}),
                        displayName: GuildMember?.displayName,
                        username: GuildMember?.user.username,
                        displayHexColor: GuildMember?.user.hexAccentColor || "#0d0d0d",
                        userStatus: {
                            status: GuildMember?.presence?.status,
                            activities: GuildMember?.presence?.activities
                        },
                        guildMemberRoles: GuildMember?.roles.cache.map((Role) => ({
                            color: Role.hexColor,
                            name: Role.name
                        })),
                        authorizedAt: UserData.web?.usedInvite?.usedAt || undefined
                    },
                    isSteamLinked: !!UserData.web?.steamUserData?.authorizedAt,
                    steam: {
                        authorized: UserData.web?.steamUserData?.authorizedAt,
                        steamId: UserData.web?.steamUserData?.steamId,
                        username: UserData.web?.steamUserData?.username,
                        profileUrl: UserData.web?.steamUserData?.profileUrl,
                        avatar: UserData.web?.steamUserData?.avatar,
                        location: UserData.web?.steamUserData?.location
                    },
                    characters: undefined
                }

                Response.status(200).send({status: 200, json: JSON })
                return
            } else {
                // pokud mame session v pameti, pouze zpracujeme novy login
                ExistingSession.HandleSessionLogin(false)
                const GuildMember = Discord.guilds.cache.get(UserData.guildId)?.members.cache.get(UserData.userId)

                const JSON = {
                    discord: {
                        avatar: GuildMember?.displayAvatarURL({forceStatic: false, size: 64}),
                        displayName: GuildMember?.displayName,
                        username: GuildMember?.user.username,
                        displayHexColor: GuildMember?.user.hexAccentColor || "#0d0d0d",
                        userStatus: {
                            status: GuildMember?.presence?.status,
                            activities: GuildMember?.presence?.activities
                        },
                        guildMemberRoles: GuildMember?.roles.cache.map((Role) => ({
                            color: Role.hexColor,
                            name: Role.name
                        })),
                        authorizedAt: UserData.web?.usedInvite?.usedAt || undefined
                    },
                    isSteamLinked: !!UserData.web?.steamUserData?.authorizedAt,
                    steam: {
                        authorized: UserData.web?.steamUserData?.authorizedAt,
                        steamId: UserData.web?.steamUserData?.steamId,
                        username: UserData.web?.steamUserData?.username,
                        profileUrl: UserData.web?.steamUserData?.profileUrl,
                        avatar: UserData.web?.steamUserData?.avatar,
                        location: UserData.web?.steamUserData?.location
                    },
                    characters: undefined
                }

                Response.status(200).send({status: 200, json: JSON })
                return
            }
        } else {
            Response.status(401)
            return
        }
    })
}

export default ValidateSession;