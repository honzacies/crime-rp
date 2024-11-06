import { Express, ExpressServer } from "../classes/Server";
import { GenerateAuthURL } from "../utils/WebAuth";

const RequestAuthorizeDiscordLink = async () => {
    ExpressServer.get("/RequestAuthorizeDiscordLink", async (Request: Express.Request, Response: Express.Response) => {
        const URL = await GenerateAuthURL()

        Response.send({
            url: URL
        })
    })
}

export default RequestAuthorizeDiscordLink;