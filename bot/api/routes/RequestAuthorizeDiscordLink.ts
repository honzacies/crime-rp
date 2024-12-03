import {Express, ExpressServer} from "../classes/Server";
import {GenerateAuthURL} from "../utils/WebAuth";
import {IdentifyClientSecretKey} from "../utils/ClientSecretKey";

const RequestAuthorizeDiscordLink = async () => {
    function IsBase64(Text: string) {
        if (!Text || typeof Text !== 'string') return false;

        const base64Regex = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
        return base64Regex.test(Text) && Text.length % 4 === 0;
    }

    // @ts-ignore
    ExpressServer.get("/RequestAuthorizeDiscordLink", async (Request: Express.Request, Response: Express.Response) => {
        if (!Request.query.client_sk) {
            return Response.status(400).send({error: "Illegal request"})
        }

        const ClientSecretKey = Request.query.client_sk as string

        if (!IsBase64(ClientSecretKey)) {
            return Response.status(400).send({error: "Illegal request"})
        }

        const DeviceInfo = await IdentifyClientSecretKey(ClientSecretKey)

        if (DeviceInfo.deviceIdentified) {
            const URL = await GenerateAuthURL()
            Response.status(200).send({url: URL})
            return
        } else {
            return Response.status(400).send({error: "Illegal request"})
        }
    })
}

export default RequestAuthorizeDiscordLink;