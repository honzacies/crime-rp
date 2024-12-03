import { DiscordValidStates, Express, ExpressServer } from "../classes/Server";
import {GenerateAuthURL, HandleDiscordAuth} from "../utils/WebAuth";
import {DecryptData, EncryptData} from "../utils/Encryption";
import {IdentifyClientSecretKey} from "../utils/ClientCredentialsManager";

const RequestHandleDiscordLink = async () => {
    // @ts-ignore
    ExpressServer.post("/RequestHandleDiscordLink", async (Request: Express.Request, Response: Express.Response) => {
        if(!Request.body.code || !Request.body.state) {
            Response.status(401).send({ message: "Illegal request" })
            return
        }

        if(!DiscordValidStates.get(Request.body.state)) {
            Response.status(401).send({ message: "Neplatný state" })
            return
        }

        if(!Request.body.code) {
            Response.status(401).send({ message: "Neplatný code" })
            return
        }

        if(DiscordValidStates.get(Request.body.state) !== undefined) {
            await HandleDiscordAuth({
                Code: Request.body.code,
                State: DiscordValidStates.get(Request.body.state) || null,
                Response: Response
            })
        } else {
            return Response.status(401).send({ redirect: "/discord-auth-error" })
        }
    })
}

export default RequestHandleDiscordLink;