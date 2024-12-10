import {DeviceSchema} from "../database/DeviceSchema";
import crypto from "node:crypto";
import {Express} from "../classes/Server";

interface IntroduceMyselfBody {
    deviceId: string;
    Request: Express.Request;
    Response: Express.Response;
}

interface DeviceInfo {
    userAgent?: string;
    width: number;
    height: number;
}

const IntroduceMyself = async ({deviceId, Request, Response}: IntroduceMyselfBody) => {
    // Validate deviceId format (base64)
    if (!deviceId || !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(deviceId)) {
        return Response.status(400).send({
            e: {
                m: "Suspicious request"
            }
        })
    }

    // Decode deviceId and split into UUID and device info
    const decodedDeviceId = atob(deviceId);
    const [uuid, deviceInfoString] = decodedDeviceId.split(":");

    // Validate UUID and device info format (both base64)
    if (!/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(uuid) ||
        !/^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(deviceInfoString)) {
        return Response.status(400).send({
            error: {
                meaning: "400 Bad Request",
                text: "Tvůj klient odeslal nesprávný požadavek."
            }
        })
    }

    // Parse device info as JSON
    let deviceInfo: DeviceInfo;
    try {
        deviceInfo = JSON.parse(atob(deviceInfoString));
    } catch (error) {
        return Response.status(400).send({
            error: {
                meaning: "400 Bad Request",
                text: "Tvůj klient odeslal nesprávný požadavek."
            }
        })
    }

    // Validate device info (user agent, width, height)
    if (!deviceInfo.userAgent || isNaN(deviceInfo.width) || deviceInfo.width < 640 ||
        isNaN(deviceInfo.height) || deviceInfo.height < 480) {
        return Response.status(400).send({
            error: {
                meaning: "400 Bad Request",
                text: "Tvůj klient odeslal nesprávný požadavek."
            }
        })
    }

    const {userAgent = undefined, width, height} = deviceInfo;

    // Find or create device in database
    let identifiedDevice = await DeviceSchema.findOne({deviceId: uuid});
    const key = crypto.randomBytes(32).toString("base64");

    if (identifiedDevice) {
        identifiedDevice.privateKey = key;
        await identifiedDevice.save();
    } else {
        identifiedDevice = await DeviceSchema.create({
            userAgent,
            width,
            height,
            privateKey: key,
            deviceId: uuid
        });
    }

    // Send response with client key
    Response.status(200).send({
        r: {
            k: identifiedDevice.privateKey,
        }
    })
};

export default IntroduceMyself