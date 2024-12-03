import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';
import config from "../config.json"

// definice HandleDiscordAuth
const Handler = async (Request: NextApiRequest, Response: NextApiResponse) => {
    if(Request.method === "GET") {
        if(!Request.query.device_id) {
            return Response.status(400).send({ error: "Illegal request" })
        }

        axios.post(config.apiURL + "/RequestAuthorizeDiscordLink", { device_id: Request.query.device_id as string }, {}).then((ApiRequest) => {
            Response.send(ApiRequest.data)
        }).catch((e) => {
            if(e) {
                Response.status(500).send({ error: e })
            }
        })
    } else {
        Response.status(405).send({ error: "Method Not Allowed" })
    }
};

export default Handler;
