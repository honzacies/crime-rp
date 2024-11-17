import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';
import config from "../config.json"
import {getCookieFromSrc} from "@/app/utils/CookieManager";

const Handler = async (Request: NextApiRequest, Response: NextApiResponse) => {
    if (Request.method === "GET") {
        if(!Request.headers.cookie) {
            Response.status(401).end()
            return
        }

        const RequestCookie = Request.headers.cookie;

        if(getCookieFromSrc("UAT", RequestCookie) !== null) {
            axios.get(config.apiURL + "/RequestUserData", {
                headers: {
                    "cookie" : RequestCookie
                }
            }).then((ApiResponse) => {
                Response.status(ApiResponse.status).send(ApiResponse.data)
                return
            }).catch((err) => {
                if(err) {
                    Response.status(500).send(err)
                }
            })
        } else {
            Response.status(401).end()
            return
        }
    } else {
        Response.status(405).send('Method Not Allowed');
    }
};

export default Handler;
