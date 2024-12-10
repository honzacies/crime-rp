import { IdentifyDeviceId } from "../utils/ClientCredentialsManager";
import { GenerateAuthURL } from "../utils/WebAuth";
import { Express } from "../classes/Server";
import {EncryptData} from "../utils/Encryption";

const RequestDiscordAuth = async (Request: Express.Request, Response: Express.Response) => {
    const DeviceId = Request.headers.authorization;

    // Validate device ID format
    if (!DeviceId) {
        return Response.status(400).send({
            error: {
                meaning: "400 Bad Request",
                text: "Tvůj klient odeslal nesprávný požadavek."
            }
        })
    }

    // Decode device ID and split into UUID and device info (omitted in this case)
    const UUID = DeviceId.split(":")[0];

    // Identify device and generate auth URL
    const DeviceInfo = await IdentifyDeviceId(UUID);

    if (DeviceInfo.deviceIdentified && DeviceInfo.privateKey) {
        const URL = await GenerateAuthURL(UUID);
        const Encrypted = await EncryptData(JSON.stringify({ url: URL }), DeviceInfo.privateKey)
        Response.status(200).send({ iv: Encrypted.iv, data: Encrypted.data });
    } else {
        return Response.status(400).send({
            error: {
                meaning: "400 Bad Request",
                text: "Tvůj klient odeslal nesprávný požadavek."
            }
        })
    }
};

export default RequestDiscordAuth;