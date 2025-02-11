import { Server, Logger } from "../../../Index";
import { GetWebsiteUser } from "../../../managers/WebsiteUserManager";
import { GetSession } from "../../../managers/UserSessionManager";
import { Request, Response } from "express";
import ViewConsoleMessages from "./dash/ViewConsoleMessages";
import ViewClientGuilds from "./dash/ViewClientGuilds";
import ViewGuildsConfig from "./dash/ViewGuildsConfig";
import ViewClientStats from "./dash/ViewClientStats";
import KillClient from "./dash/KillClient";
import ViewDiscordBotBoxStats from "./dash/ViewDiscordBotBoxStats";
import ViewMembersBoxStats from "./dash/ViewMembersBoxStats";
import UpdateGuildsConfig from "./dash/UpdateGuildsConfig";
import ViewRolesConfig from "./dash/ViewRolesConfig";

export default function () {
    Logger.Log(`Server`, `Načten endpoint \x1b[38;5;202m/v1/rpc/Dashboard\x1b[38;5;208m`, `info`, 208)

    // @ts-ignore
    Server.App.post("/v1/rpc/Dashboard", async (Request, Response) => {
        const HeadersCallback = await CheckIfHeadersAndBody(Request, Response)

        if (HeadersCallback === "COOKIES_FOUND") {
            const LoginCallback = await ValidateLogin(Request, Response)

            if (LoginCallback === "VALIDATED") {
                await HandleRPCRequest(Request, Response)
            } else {
                return
            }
        } else {
            return
        }
    });
}

function CheckIfHeadersAndBody(Request: Request, Response: Response): Promise<string> {
    return new Promise((resolve, reject) => {
        const ServerInfo = Server.GetServerInfo();

        if (Request.headers.cookie && Request.body.action) {
            resolve("COOKIES_FOUND");
        } else {
            Response.status(401).send({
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
            resolve("NO_COOKIES");
        }
    });
}

async function ValidateLogin(Request: Request, Response: Response): Promise<string> {
    const SplittedCookies = Request.headers.cookie?.split(';').reduce((LookedFor: any, Cookie: any) => {
        const [CookieName, CookieValue] = Cookie.trim().split('=');
        LookedFor[CookieName] = CookieValue;
        return LookedFor;
    }, {} as Record<string, string>);

    const SessionId = SplittedCookies?.SI;
    const ServerInfo = Server.GetServerInfo()

    if (SessionId === "" || SessionId === undefined || SessionId === null) {
        Response.status(401).send({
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
        return "NOT_AUTHENTICATED"
    }

    const Session = await GetSession(SessionId)
    const WebsiteUser = await GetWebsiteUser(Session?.SessionBelongsTo || "")

    if (Session === null || !WebsiteUser) {
        Response.status(200).send({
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

        return "NOT_AUTHENTICATED"
    } else {
        return "VALIDATED"
    }
}

async function HandleRPCRequest(Request: Request, Response: Response): Promise<string> {
    const ValidActions = [
        "ViewConsoleMessages",
        "ViewGuildsConfig",
        "ViewClientGuilds",
        "ViewClientStats",
        "ViewRolesConfig",
        "KillClient",
        "ViewDiscordBotBoxStats",
        "ViewMembersBoxStats",
        "UpdateGuildsConfig"
    ]

    try {
        if (ValidActions.includes(Request.body.action)) {
            switch (Request.body.action) {
                case "ViewConsoleMessages":
                    ViewConsoleMessages(Request, Response)
                    return "RESOLVED"
                case "ViewGuildsConfig":
                    ViewGuildsConfig(Request, Response)
                    return "RESOLVED"
                case "ViewClientGuilds":
                    ViewClientGuilds(Request, Response)
                    return "RESOLVED"
                case "ViewClientStats":
                    ViewClientStats(Request, Response)
                    return "RESOLVED"
                case "ViewRolesConfig":
                    ViewRolesConfig(Request, Response)
                    return "RESOLVED"
                case "KillClient":
                    KillClient(Request, Response)
                    return "RESOLVED"
                case "ViewDiscordBotBoxStats":
                    ViewDiscordBotBoxStats(Request, Response)
                    return "RESOLVED"
                case "ViewMembersBoxStats":
                    ViewMembersBoxStats(Request, Response)
                    return "RESOLVED"
                case "UpdateGuildsConfig":
                    UpdateGuildsConfig(Request, Response)
                    return "RESOLVED"
            }
            return "UNRESOLVED"
        }
    } catch (e) {
        if (e) {
            return "UNRESOLVED"
        }
    }

    return "UNRESOLVED"
}