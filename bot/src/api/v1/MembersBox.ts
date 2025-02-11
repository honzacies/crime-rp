import { DiscordClient, Server, Config, Logger } from "../../Index";
import { GetWebsiteUser } from "../../managers/WebsiteUserManager";
import { GetSession } from "../../managers/UserSessionManager";

export default function () {
    Logger.Log(`Server`, `Načten endpoint \x1b[38;5;202m/v1/MembersBox\x1b[38;5;208m`, `info`, 208)

    // @ts-ignore
    Server.App.get("/v1/MembersBox", async (Request, Response) => {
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
                    if(WebsiteUser.Permissions.ViewDashboard === false) {
                        return Response.status(401).send({
                            clientUpdate: {
                                API: {
                                    ok: true,
                                    release: ServerInfo.APIVersion,
                                },
                                error: {
                                    rejected: true,
                                    reason: "NO_PERMISSION"
                                }
                            }
                        })
                    }

                    return Response.status(200).send({
                        clientUpdate: {
                            API: {
                                ok: true,
                                release: ServerInfo.APIVersion,
                            },
                            user: {
                                authenticated: true
                            },
                            members: DiscordClient.guilds.cache.get(Config.MainDiscordGuildId)?.members.cache.filter((Member) => !Member.user.bot).map((Member) => ({
                                username: Member.user.username,
                                displayName: Member.displayName,
                                avatar: Member.user.displayAvatarURL({ forceStatic: false }),
                            })).slice(0, 10)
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