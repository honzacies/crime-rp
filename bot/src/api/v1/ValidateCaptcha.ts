import { ValidateCaptcha } from "../../managers/CaptchaManager";
import { DiscordClient, Logger, Server } from "../../Index";

export default function () {
    Logger.Log(`Server`, `Načten endpoint \x1b[38;5;202m/v1/ValidateCaptcha\x1b[38;5;208m`, `info`, 208)

    // @ts-ignore
    Server.App.post("/v1/ValidateCaptcha", async (Request, Response) => {
        const Body = Request.body as any

        if (typeof Body !== 'object' || typeof Body.token !== 'string' || typeof Body.expectedAction !== 'string' || typeof Body.siteKey !== 'string') {
            return Response.status(400).send({
                clientUpdate: {
                    discordAuthRejected: true,
                    reason: "INVALID_CAPTCHA",
                    actions: {
                        redirect: false,
                        verifyAgain: true
                    }
                }
            })
        } else {
            const CaptchaApiKey = "AIzaSyDiKPCDdmQBNOws-BuF1SzDMnYxj3TUJrI"
            ValidateCaptcha(CaptchaApiKey, Body)
            .then(async (ValidateCaptchaResponse) => {
                const ValidateCaptchaResponseBody = ValidateCaptchaResponse.data as any

                const ExpectedActions = [
                    "AuthorizeDiscordUser"
                ]

                if (!ExpectedActions.includes(Body.expectedAction)) {
                    return Response.status(400).send({
                        clientUpdate: {
                            discordAuthRejected: true,
                            reason: "INVALID_REQUEST",
                            actions: {
                                redirect: false,
                                verifyAgain: true
                            }
                        }
                    });
                }

                if (ValidateCaptchaResponseBody.riskAnalysis && typeof ValidateCaptchaResponseBody.riskAnalysis.score === 'number') {
                    if (ValidateCaptchaResponseBody.riskAnalysis.score > 0.5) {
                        if(!Request.headers["user-agent"]) {
                            return Response.status(400).send({
                                clientUpdate: {
                                    discordAuthRejected: true,
                                    reason: "SUSPICIOUS_CLIENT_REQUEST",
                                    actions: {
                                        redirect: false,
                                        verifyAgain: true
                                    }
                                }
                            })
                        }

                        const AuthorizationURL = await DiscordClient.GenerateAuthorizationURL(Request.headers, Request.ip || "N/A")

                        return Response.status(200).send({
                            clientUpdate: {
                                discordAuthRejected: false,
                                reason: "CAPTCHA_PASSED",
                                actions: {
                                    redirect: true,
                                    redirectUrl: AuthorizationURL
                                }
                            }
                        })
                    } else {
                        return Response.status(400).send({
                            clientUpdate: {
                                discordAuthRejected: true,
                                reason: "SUSPICIOUS_INTERACTION",
                                actions: {
                                    redirect: false,
                                    verifyAgain: true
                                }
                            }
                        })
                    }
                } else {
                    return Response.status(400).send({
                        clientUpdate: {
                            discordAuthRejected: true,
                            reason: "INVALID_CAPTCHA_RESPONSE",
                            actions: {
                                redirect: false,
                                verifyAgain: true
                            }
                        }
                    })
                }
            }).catch((err) => {
                if (err) {
                    console.log(err)
                }
            })
        }
    })
}