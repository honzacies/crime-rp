import { UserSchema } from "../../database/UserSchemas";
import { Express, ExpressServer } from "../classes/Server";
import { GenerateSteamAuthURL } from "../utils/WebAuth";

const RequestAuthorizeSteamLink = async () => {
    ExpressServer.post("/RequestAuthorizeSteamLink", async (Request: Express.Request, Response: Express.Response) => {
        if (Request.body.accessToken) {
            const User = await UserSchema.findOne({ "web.userAccessToken": Request.body.accessToken })

            if (User) {
                const URL = await GenerateSteamAuthURL()

                Response.send({
                    url: URL
                })
            } else {
                Response.status(401).send({ message: "Unauthorized" })
            }
        } else {
            Response.status(401).send({ message: "Unauthorized" })
        }
    })
}

export default RequestAuthorizeSteamLink;