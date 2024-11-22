import axios from 'axios';
import type {NextApiRequest, NextApiResponse} from 'next';
import config from "../config.json"

const Handler = async (Request: NextApiRequest, Response: NextApiResponse) => {
    if (Request.method === "POST") {
        const Headers = Request.headers;

        if (Headers["x-github-delivery"] &&
            Headers["x-github-event"] &&
            Headers["x-github-hook-id"] &&
            Headers["x-github-hook-installation-target-id"] &&
            Headers["x-github-hook-installation-target-type"] &&
            Headers["x-hub-signature-256"]) {
            const Delivery = Headers["x-github-delivery"] as string
            const Event = Headers["x-github-event"] as string
            const HookId = Headers["x-github-hook-id"] as string
            const HookInstallationTargetId = Headers["x-github-hook-installation-target-id"] as string
            const HookInstallationTargetType = Headers["x-github-hook-installation-target-type"] as string
            const Payload = Request.body as any

            const Signature = Headers["x-hub-signature-256"] as string

            axios.post(config.apiURL + "/GithubWebhook", Payload, {
                headers: {
                    "x-github-delivery": Delivery,
                    "x-github-event" : Event,
                    "x-github-hook-id": HookId,
                    "x-github-hook-installation-target-id": HookInstallationTargetId,
                    "x-github-hook-installation-target-type": HookInstallationTargetType,
                    "x-hub-signature-256" : Signature
                }
            }).then((ApiRequest) => {
                Response.status(ApiRequest.status).send(ApiRequest.data)
            }).catch(err => {
                Response.status(err.status || 500)
            })
        } else {
            Response.status(401).end()
        }
    } else {
        Response.status(405).send('Method Not Allowed');
    }
};

export default Handler;
