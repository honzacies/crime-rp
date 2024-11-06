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
    const UAT = getCookieFromSrc("UAT", Request.headers.cookie || "")
    if (UAT !== null && UAT.trim() !== "") {
        axios.get(config.apiURL + "/RequestHandleSteamLink" + "?" + Request.url?.split("?")[1], {headers: {Authorization: UAT}})
            .then((ApiResponse) => {
                Response.status(ApiResponse.status).send(ApiResponse.data)
            })
            .catch((e) => {
                Response.status(500).send(e)
            })
    } else {
        Response.redirect("/")
    }
};

export default Handler;
