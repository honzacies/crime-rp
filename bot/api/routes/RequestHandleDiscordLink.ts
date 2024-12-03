import { DiscordValidStates, Express, ExpressServer } from "../classes/Server";
import {GenerateAuthURL, HandleDiscordAuth} from "../utils/WebAuth";
import {DecryptData, EncryptData} from "../utils/Encryption";
import {IdentifyClientSecretKey} from "../utils/ClientSecretKey";

const RequestHandleDiscordLink = async () => {
    // @ts-ignore
    ExpressServer.post("/RequestHandleDiscordLink", async (Request: Express.Request, Response: Express.Response) => {
        const Body = JSON.parse(Request.body)

        if (!Request.query.client_sk) {
            return Response.status(400).send({error: "Illegal request"})
        }

        if(!DiscordValidStates.get(Body.state)) {
            Response.status(401).send({ message: "Neplatný state" })
            return
        }

        if(!Body.code) {
            Response.status(401).send({ message: "Neplatný code" })
            return
        }

        const ClientSecretKey = Request.query.client_sk as string

        const DeviceInfo = await IdentifyClientSecretKey(ClientSecretKey)

        if (DeviceInfo.deviceIdentified) {
            if(DiscordValidStates.get(Body.state) !== undefined) {
                await HandleDiscordAuth({
                    Code: Body.code,
                    State: DiscordValidStates.get(Body.state) || null,
                    Response: Response,
                    SecretKey: ClientSecretKey
                })
            } else {
                return Response.status(200).send({ redirect: "/discord-auth-error" })
            }
        } else {
            return Response.status(400).send({error: "Illegal request"})
        }
    })
}

export default RequestHandleDiscordLink;