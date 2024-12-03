import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';
import config from "../config.json"

const Handler = async (Request: NextApiRequest, Response: NextApiResponse) => {
    if (Request.method === "POST") {
        if(!Request.body.device_id) {
            return Response.status(401).send({ error: "Illegal request" })
        }

        axios.post(config.apiURL + "/IntroduceMyself", { "device_id" : atob(Request.body.device_id) }).then((ApiRequest) => {
            Response.status(ApiRequest.status).send(ApiRequest.data)
        }).catch((err) => {
            if(err) {
                Response.status(500).send(err)
            }
        })
    } else {
        Response.status(405).send({ error: "Illegal request" });
    }
};

export default Handler;
