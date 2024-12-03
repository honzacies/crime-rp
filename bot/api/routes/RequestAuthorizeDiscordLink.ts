import {Express, ExpressServer} from "../classes/Server";
import {GenerateAuthURL} from "../utils/WebAuth";
import {IdentifyDeviceId} from "../utils/ClientCredentialsManager";

const RequestAuthorizeDiscordLink = async () => {
    function IsBase64(Text: string) {
        if (!Text || typeof Text !== 'string') return false;

        const base64Regex = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;
        return base64Regex.test(Text) && Text.length % 4 === 0;
    }

    // @ts-ignore
    ExpressServer.post("/RequestAuthorizeDiscordLink", async (Request: Express.Request, Response: Express.Response) => {
        if (!Request.body.device_id) {
            return Response.status(200).send({error: "Illegal request"})
        }

        const DeviceId = Request.body.device_id.split(":")[0]

        if (!IsBase64(DeviceId)) {
            return Response.status(200).send({error: "Illegal request"})
        }

        const DeviceInfo = await IdentifyDeviceId(DeviceId)

        if (DeviceInfo.deviceIdentified) {
            const URL = await GenerateAuthURL(DeviceId)
            Response.status(200).send({url: URL})
            return
        } else {
            return Response.status(200).send({error: "Illegal request"})
        }
    })
}

export default RequestAuthorizeDiscordLink;