import { DiscordClient, Server, Config, Logger } from "../../Index";
import { GetSession } from "../../managers/UserSessionManager";
import { GetWebsiteUser } from "../../managers/WebsiteUserManager";

export default function () {
    Logger.Log(`Server`, `Načten endpoint \x1b[38;5;202m/v1/SendAPIHello\x1b[38;5;208m`, `info`, 208)

    // @ts-ignore
    Server.App.get("/v1/SendAPIHello", async (Request, Response) => {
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

                if (Session === null) {
                    return Response.status(200).send({
                        clientUpdate: {
                            API: {
                                ok: true,
                                release: ServerInfo.APIVersion,
                            },
                            user: {
                                authenticated: false
                            },
                            notifications: {
                                available: false,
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
                                authenticated: true,
                            },
                            menu: {
                                userInfo: {
                                    displayName: DiscordUser?.displayName,
                                    username: "@" + DiscordUser?.user.username,
                                    avatar: DiscordUser?.displayAvatarURL({ forceStatic: false }),
                                },
                                features: {
                                    myAccount: true,
                                    myRequests: true,
                                    dashboard: true,
                                }
                            },
                            notifications: {
                                available: false,
                                reason: "NOT_IMPLEMENTED_YET"
                            }
                        }
                    });
                }
            } else {
                return Response.status(200).send({
                    clientUpdate: {
                        API: {
                            ok: true,
                            release: ServerInfo.APIVersion,
                        },
                        user: {
                            authenticated: false
                        },
                        notifications: {
                            available: false,
                            reason: "LOGIN_REQUIRED"
                        }
                    }
                });
            }
        } else {
            const ServerInfo = Server.GetServerInfo()

            return Response.status(200).send({
                clientUpdate: {
                    API: {
                        ok: true,
                        release: ServerInfo.APIVersion,
                    },
                    user: {
                        authenticated: false
                    },
                    notifications: {
                        available: false,
                        reason: "LOGIN_REQUIRED"
                    }
                }
            });
        }
    });
}