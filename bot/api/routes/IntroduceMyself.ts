import { Express, ExpressServer } from "../classes/Server";
import {DeviceSchema} from "../database/DeviceSchema";
import crypto from "node:crypto";

interface IntroduceMyselfExpectation {
    userAgent: string;
    width: number;
    height: number;
}

const IntroduceMyself = async () => {
    function IsBase64(Text: string) {
        if (!Text || typeof Text !== 'string') return false;

        const base64Regex = /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/;

        return base64Regex.test(Text) && Text.length % 4 === 0;
    }

    function IsJsonString(Text: string) {
        try {
            const Parsed = JSON.parse(Text);
            return typeof Parsed === "object" && Parsed !== null;
        } catch (e) {
            return false;
        }
    }

    ExpressServer.get("/IntroduceMyself", async (Request: Express.Request, Response: Express.Response) => {
        // pokud neni device_id nebo device_id neni base64
        if(!Request.body.device_id) {
            Response.status(400).send({ error: "Illegal request" })
            return
        }

        if(!IsBase64(Request.body.device_id)) {
            Response.status(400).send({ error: "Illegal request" })
            return
        }

        // pokud neni uuid nebo device_id base64 a device_info neni json
        const AtobDeviceId = atob(Request.body.device_id)
        const AtobUUID = AtobDeviceId.split(":")[0]

        if(!IsBase64(AtobUUID)) {
            Response.status(400).send({ error: "Illegal request" })
            return
        }

        const AtobDeviceInfo = AtobDeviceId.split(":")[1]

        if(!IsBase64(AtobDeviceInfo)) {
            Response.status(400).send({ error: "Illegal request" })
            return
        }

        if(!IsJsonString(atob(AtobDeviceInfo))) {
            Response.status(400).send({ error: "Illegal request" })
            return
        }

        // pokud vse ok, zapisujem a schvalujem
        const FinalJSON = JSON.parse(atob(AtobDeviceInfo)) as IntroduceMyselfExpectation;

        const DeviceId = atob(AtobDeviceInfo)
        const UserAgent = FinalJSON.userAgent.length === 0 ? undefined : FinalJSON.userAgent;
        const Width = Number(FinalJSON.width)
        const Height = Number(FinalJSON.height)

        if (
            !UserAgent ||
            typeof Width === "string" ||
            isNaN(Width) ||
            Width < 640 ||
            typeof Height === "string" ||
            isNaN(Height) ||
            Height < 480
        ) {
            Response.status(400).send({ error: "Illegal request" })
            return
        }

        // generace private klice pro uzivatele

        const PrivateKey = crypto.createHash('sha256').update(DeviceId).digest()

        await DeviceSchema.create({
            userAgent: UserAgent,
            width: Width,
            height: Height,
            privateKey: PrivateKey,
            deviceId: DeviceId
        }).then(() => {
            Response.status(200).send({ client_sk: PrivateKey })
        })
    })
}

export default IntroduceMyself