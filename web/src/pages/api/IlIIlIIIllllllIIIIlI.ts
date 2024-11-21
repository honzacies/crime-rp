import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';
import config from "../config.json"

const Handler = async (Request: NextApiRequest, Response: NextApiResponse) => {
    if (Request.method === "POST") {
        axios.post(config.apiURL + "/GithubWebhook", Request.body).then((ApiRequest) => {
            Response.status(ApiRequest.status).send(ApiRequest.data)
        }).catch(err => {
            Response.status(err.status || 500)
        })
    } else {
        Response.status(405).send('Method Not Allowed');
    }
};

export default Handler;
