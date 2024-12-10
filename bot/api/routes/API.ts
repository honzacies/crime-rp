import {Express, ExpressServer} from "../classes/Server";
import {DecryptData} from "../utils/Encryption";
import {IdentifyDeviceId} from "../utils/ClientCredentialsManager";
import IntroduceMyself from "../events/IntroduceMyself";
import RequestDiscordAuth from "../events/RequestDiscordAuth";
import RequestSteamAuth from "../events/RequestSteamAuth";
import RequestUserData from "../events/RequestUserData";
import RequestMyProfile from "../events/RequestMyProfile";

const ApiRoute = async () => {
    const Server = ExpressServer as any

    Server.post("/API", async (Request: Express.Request, Response: Express.Response) => {
        if (!Request.body) {
            // pokud neni device id, ani data a ani iv
            if (!Request.body.d && !Request.body.data && !Request.body.iv) {
                Response.status(400).send({
                    error: {
                        meaning: "400 Bad Request",
                        text: "Tvůj klient odeslal nesprávný požadavek."
                    }
                })
                return
            }
        }

        const event = Request.body.e

        if (!event) {
            const DeviceId = Request.headers.authorization
            const Data = Request.body.data
            const IV = Request.body.iv

            if (DeviceId) {
                const UUID = DeviceId.split(":")[0]
                const Device = await IdentifyDeviceId(UUID)

                if (Device.deviceIdentified && Device.privateKey) {
                    try {
                        const Decrypted = await DecryptData(Data, Device.privateKey, IV)
                        const DecryptedData = Decrypted.data
                        const Parsed = JSON.parse(String(DecryptedData))

                        if (Parsed.e === "RequestDiscordAuth") {
                            await RequestDiscordAuth(Request, Response)
                            return
                        }
                        if (Parsed.e === "RequestUserData") {
                            await RequestUserData(Parsed, Request, Response)
                            return
                        }
                        if (Parsed.e === "RequestMyProfile") {
                            await RequestMyProfile(Parsed, Request, Response)
                            return
                        }
                        if (Parsed.e === "RequestSteamAuth") {
                            await RequestSteamAuth(Request, Response)
                        }
                    } catch(e) {
                        if(e) {
                            return Response.status(400).send({
                                error: {
                                    meaning: "400 Bad Request",
                                    text: "Tvůj klient odeslal nesprávný požadavek."
                                }
                            })
                        }
                    }

                    return Response.status(400).send({
                        error: {
                            meaning: "400 Bad Request",
                            text: "Tvůj klient odeslal nesprávný požadavek."
                        }
                    })
                } else {
                    return Response.status(401).send({
                        error: {
                            meaning: "401 Unauthorized",
                            text: "Tvůj klient uvedl neplatné údaje v požadavku."
                        }
                    })
                }
            } else {
                return Response.status(401).send({
                    error: {
                        meaning: "401 Unauthorized",
                        text: "Tvůj klient uvedl neplatné údaje v požadavku."
                    }
                })
            }
        } else {
            if (atob(event) === "IntroduceMyself") {
                await IntroduceMyself({deviceId: atob(Request.body.d), Request, Response})
            }
        }
    })
}

export default ApiRoute;