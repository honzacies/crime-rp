import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';
import config from "../config.json"
import {getCookieFromSrc} from "@/app/utils/CookieManager";

const Handler = async (Request: NextApiRequest, Response: NextApiResponse) => {
    if (Request.method === "GET") {
        axios.get(config.apiURL + "/PublicKey", {}).then((ApiResponse) => {
            Response.status(ApiResponse.status).send(ApiResponse.data)
            return
        }).catch((err) => {
            if(err) {
                Response.status(500).send(err)
            }
        })
    } else {
        Response.status(405).send('Method Not Allowed');
    }
};

export default Handler;
