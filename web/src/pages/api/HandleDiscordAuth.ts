import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';
import config from "../config.json"

const Handler = async (Request: NextApiRequest, Response: NextApiResponse) => {
    if (Request.method === "GET") {
        axios.post(config.apiURL + "/RequestHandleDiscordLink", { state: Request.query.state, code: Request.query.code }, { headers: { cookie: Request.headers.cookie } }).then((ApiRequest) => {
            const AccessToken = ApiRequest.data.AccessToken;

            Response.setHeader('Set-Cookie', `UAT=${AccessToken}; Path=/; Max-Age=${60 * 60 * 24 * 365 * 10}; SameSite=Lax`);
            Response.writeHead(302, { Location: '/' });
            Response.end();
        }).catch(err => {
            Response.status(err.status || 500)
        })
    } else {
        Response.status(405).send('Method Not Allowed');
    }
};

export default Handler;
