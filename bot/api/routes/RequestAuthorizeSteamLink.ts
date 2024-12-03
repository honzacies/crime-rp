import { UserSchema } from "../../database/UserSchemas";
import { Express, ExpressServer } from "../classes/Server";
import { GenerateSteamAuthURL } from "../utils/WebAuth";
import {EncryptData} from "../utils/Encryption";
import {getCookieFromSrc} from "../utils/CookieManager";

const RequestAuthorizeSteamLink = async () => {
    ExpressServer.post("/RequestAuthorizeSteamLink", async (Request: Express.Request, Response: Express.Response) => {
        if (Request.headers.cookie) {
            const User = await UserSchema.findOne({ "web.userAccessToken": getCookieFromSrc("UAT", Request.headers.cookie) })

            if (User) {
                const URL = await GenerateSteamAuthURL()

                Response.send({
                    url: URL
                })
            } else {
                Response.status(401).send()
            }
        } else {
            Response.status(401).send()
        }
    })
}

export default RequestAuthorizeSteamLink;