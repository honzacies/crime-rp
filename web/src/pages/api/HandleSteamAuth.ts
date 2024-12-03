import axios from 'axios';
import type {NextApiRequest, NextApiResponse} from 'next';
import config from "../config.json"
import {getCookieFromSrc} from '@/app/utils/CookieManager';

interface SteamAuthResponse {
    "openid.ns": string,
    "openid.mode": string,
    "openid.op_endpoint": string,
    "openid.claimed_id": string,
    "openid.identity": string,
    "openid.return_to": string,
    "openid.response_nonce": string,
    "openid.assoc_handle": string,
    "openid.signed": string,
    "openid.sig": string
}

const Handler = async (Request: NextApiRequest, Response: NextApiResponse) => {
    if(Request.method === "GET") {
        if (Request.headers.cookie) {
            axios.get(config.apiURL + "/RequestHandleSteamLink" + "?" + Request.url?.split("?")[1], {headers: { cookie: Request.headers.cookie }})
                .then((ApiResponse) => {
                    Response.status(ApiResponse.status).send(ApiResponse.data)
                })
                .catch((e) => {
                    Response.status(500).send(e)
                })
        } else {
            Response.redirect("/")
        }
    } else {
        Response.status(405).end()
    }
};

export default Handler;
