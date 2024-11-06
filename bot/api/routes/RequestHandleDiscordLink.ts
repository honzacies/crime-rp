import { DiscordValidStates, Express, ExpressServer } from "../classes/Server";
import { HandleDiscordAuth } from "../utils/WebAuth";

const RequestHandleDiscordLink = async () => {
    ExpressServer.post("/RequestHandleDiscordLink", (Request: Express.Request, Response: Express.Response) => {
        if(!DiscordValidStates.get(Request.body.state)) {
            Response.status(400).send({ status: 400, message: "Invalid state" })
            return
        }

        if(!Request.body.code) {
            Response.status(400).send({ status: 400, message: "Invalid code" })
            return
        }

        if(DiscordValidStates.get(Request.body.state) !== undefined) {
            HandleDiscordAuth({
                Code: Request.body.code,
                State: DiscordValidStates.get(Request.body.state) || null,
                Response: Response
            })
        }
    })
}

export default RequestHandleDiscordLink;