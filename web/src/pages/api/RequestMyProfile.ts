import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';
import config from "../config.json"

const Handler = async (Request: NextApiRequest, Response: NextApiResponse) => {
    if (Request.method === "GET") {
        if(!Request.headers.authorization) {
            return Response.send(401)
        }

        axios.post(config.apiURL + "/RequestMyProfile", {
            token: Request.headers.authorization
        }).then((ApiRequest) => {
            Response.status(ApiRequest.status).send(ApiRequest.data)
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
