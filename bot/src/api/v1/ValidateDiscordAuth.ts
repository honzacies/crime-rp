import { CreateNewSession } from "../../managers/UserSessionManager";
import { GetWebsiteUser, CreateWebsiteUser } from "../../managers/WebsiteUserManager";
import { DiscordClient, Logger, Server } from "../../Index";

interface AuthorizationData {
    access_token: string,
    token_type: string,
    expires_in: number,
    refresh_token: string,
    scope: string,
    isTokenNotPresent: boolean
}

export default function () {
    Logger.Log(`Server`, `Načten endpoint \x1b[38;5;202m/v1/ValidateDiscordAuth\x1b[38;5;208m`, `info`, 208)

    // @ts-ignore
    Server.App.get("/v1/ValidateDiscordAuth", async (Request, Response) => {
        const Authorization = Request.headers['authorization']

        if (typeof Authorization !== 'string') {
            Logger.Log(`Server`, `/v1/ValidateDiscordAuth rejected: 400 Bad Request, Authorization header is not a string`, `debug`, 208)
            return Response.status(400).send({
                clientUpdate: {
                    discordAuthRejected: true,
                    reason: "INVALID_REQUEST",
                    actions: {
                        redirect: false
                    }
                }
            })
        } else {
            const Code = Authorization.split(":")[0]
            const StateHash = Authorization.split(":")[1]

            let isValidState = false;

            for (const [Key, State] of DiscordClient.ValidStates.entries()) {
                if (State.stateHash === StateHash) {
                    isValidState = true;

                    const ValidState = DiscordClient.ValidStates.get(Key)
                    if (ValidState?.valid === false) {
                        Logger.Log(`Server`, `/v1/ValidateDiscordAuth rejected: 400 Bad Request, State already used`, `debug`, 208)
                        return Response.status(400).send({
                            clientUpdate: {
                                discordAuthRejected: true,
                                reason: "STATE_ALREADY_USED",
                                actions: {
                                    redirect: false
                                }
                            }
                        });
                    }

                    const AuthorizationInfo = await DiscordClient.CheckAuthorization(Code, State.state)

                    if (AuthorizationInfo?.isTokenNotPresent === true) {
                        Logger.Log(`Server`, `/v1/ValidateDiscordAuth rejected: 400 Bad Request, Auth token not present`, `debug`, 208)
                        return Response.status(400).send({
                            clientUpdate: {
                                discordAuthRejected: true,
                                reason: "INVALID_REQUEST",
                                actions: {
                                    redirect: false
                                }
                            }
                        });
                    } else {
                        const IdentifiedUser = await DiscordClient.GetUserFromAuthorization(AuthorizationInfo as AuthorizationData)
                        const User = await GetWebsiteUser(IdentifiedUser?.id || "")

                        const ResponseFromDiscord = {
                            discordAuthRejected: false,
                            reason: typeof IdentifiedUser === "undefined" ? "INVALID_RESPONSE_FROM_DISCORD" : undefined,
                            discordUser: typeof IdentifiedUser === "undefined" ? undefined : IdentifiedUser,
                            actions: {
                                redirect: typeof IdentifiedUser === "undefined" ? false : true
                            },
                            authorization: AuthorizationInfo
                        }

                        if (!IdentifiedUser?.id) {
                            Logger.Log(`Server`, `/v1/ValidateDiscordAuth rejected: 400 Bad Request, IdentifiedUser missing id`, `debug`, 208)
                            return Response.status(400).send({
                                clientUpdate: {
                                    discordAuthRejected: true,
                                    reason: "INVALID_REQUEST",
                                    actions: {
                                        redirect: false
                                    }
                                }
                            });
                        }

                        const State = DiscordClient.ValidStates.get(Key)
                        DiscordClient.SetStateAsUsed(Key)

                        const SessionInfo = {
                            SessionIP: State?.ip || "",
                            SessionUA: State?.originalUA || "",
                            SessionBrowser: { name: State?.browser.name || "N/A", version: State?.browser.version || "N/A" },
                            SessionOS: { name: State?.os.name || "N/A", version: State?.os.version || "N/A" },
                            SessionUsedState: State,
                            SessionBelongsTo: IdentifiedUser.id
                        }

                        if (!User) {
                            CreateWebsiteUser({
                                AuthorizationCode: Code,
                                AuthorizationState: State?.state || "N/A",
                                DiscordUserId: IdentifiedUser.id
                            })
                        } else {
                            if (User) {
                                if (User.IsSuspended) {
                                    return Response.status(400).send({
                                        clientUpdate: {
                                            discordAuthRejected: true,
                                            reason: "USER_SUSPENDED",
                                            actions: {
                                                redirect: false,
                                                showSuspendedMessage: true
                                            }
                                        }
                                    });
                                }
                                if (User.IsBanned) {
                                    return Response.status(400).send({
                                        clientUpdate: {
                                            discordAuthRejected: true,
                                            reason: "USER_BANNED",
                                            actions: {
                                                redirect: false,
                                                showBannedMessage: true
                                            }
                                        }
                                    });
                                }
                                if (User.IsDeleted) {
                                    return Response.status(400).send({
                                        clientUpdate: {
                                            discordAuthRejected: true,
                                            reason: "USER_DELETED",
                                            actions: {
                                                redirect: false
                                            }
                                        }
                                    });
                                }
                            }
                        }

                        const Session = await CreateNewSession(SessionInfo)

                        if (Session && Session.success === true) {
                            return Response.status(200).send({
                                clientUpdate: {
                                    SI: Session.SessionId,
                                    discordAuthRejected: ResponseFromDiscord.discordAuthRejected,
                                    reason: ResponseFromDiscord.reason,
                                    actions: {
                                        redirect: ResponseFromDiscord.actions.redirect,
                                        redirectUrl: State?.redirectTo || "/",
                                    },
                                }
                            });
                        } else {
                            return Response.status(400).send({
                                clientUpdate: {
                                    discordAuthRejected: true,
                                    reason: "UNEXPECTED_ERROR",
                                    actions: {
                                        redirect: false
                                    }
                                }
                            });
                        }
                    }
                    break;
                }
            }

            if (!isValidState) {
                return Response.status(400).send({
                    clientUpdate: {
                        discordAuthRejected: true,
                        reason: "INVALID_REQUEST",
                        actions: {
                            redirect: false
                        }
                    }
                });
            }
        }
    })
}