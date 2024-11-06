import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';
import config from "../config.json"

const Handler = async (Request: NextApiRequest, Response: NextApiResponse) => {
    if (Request.method === "POST") {
        if(!Request.headers.authorization) {
            return Response.send(401)
        }

        if(!Request.body.s) {
            return Response.send(400)
        }

        axios.post(config.apiURL + "/ValidateSession", {
            token: Request.headers.authorization,
            sessionId: Request.body.s,
        }).then((ApiRequest) => {
            Response.send(`${Request.headers.authorization}, ${Request.body.s}`)
            //Response.status(ApiRequest.status).send(ApiRequest.data)
        }).catch((err) => {
            if(err) {
                Response.send(err)
            }
        })
    } else {
        Response.status(405).send('Method Not Allowed');
    }
};

export default Handler;
