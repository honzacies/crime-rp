import { DiscordClient, Server, Config, Logger } from "../../Index";
import { GetWebsiteUser } from "../../managers/WebsiteUserManager";
import { GetSession } from "../../managers/UserSessionManager";

export default function () {
    Logger.Log(`Server`, `Načten endpoint \x1b[38;5;202m/v1/RequestUserInfoDashboard\x1b[38;5;208m`, `info`, 208)

    // @ts-ignore
    Server.App.get("/v1/RequestUserInfoDashboard", async (Request, Response) => {
        if (Request.headers.cookie) {
            const SplittedCookies = Request.headers.cookie?.split(';').reduce((LookedFor: any, Cookie: any) => {
                const [CookieName, CookieValue] = Cookie.trim().split('=');
                LookedFor[CookieName] = CookieValue;
                return LookedFor;
            }, {} as Record<string, string>);

            const SI = SplittedCookies?.SI;
            const ServerInfo = Server.GetServerInfo()

            if (SI !== "") {
                const Session = await GetSession(SI)
                const WebsiteUser = await GetWebsiteUser(Session?.SessionBelongsTo || "")
                const ServerInfo = Server.GetServerInfo()

                if (Session === null || !WebsiteUser) {
                    return Response.status(401).send({
                        clientUpdate: {
                            error: {
                                reason: "LOGIN_REQUIRED"
                            }
                        }
                    });
                } else {
                    const DiscordUser = await DiscordClient.guilds.cache.get(Config.MainDiscordGuildId)?.members.fetch(Session.SessionBelongsTo);

                    return Response.status(200).send({
                        clientUpdate: {
                            API: {
                                ok: true,
                                release: ServerInfo.APIVersion,
                            },
                            user: {
                                authenticated: true
                            },
                            userInfo: {
                                displayName: DiscordUser?.displayName,
                                username: "@" + DiscordUser?.user.username,
                                avatar: DiscordUser?.displayAvatarURL({ forceStatic: false }),
                            },
                            permissions: WebsiteUser.Permissions
                        }
                    });
                }
            } else {
                return Response.status(401).send({
                    clientUpdate: {
                        error: {
                            reason: "LOGIN_REQUIRED"
                        }
                    }
                })
            }
        } else {
            return Response.status(401).send({
                clientUpdate: {
                    error: {
                        reason: "LOGIN_REQUIRED"
                    }
                }
            })
        }
    });
}