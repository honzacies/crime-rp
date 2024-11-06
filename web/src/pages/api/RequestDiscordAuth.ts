import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';
import config from "../config.json"

// definice HandleDiscordAuth
const Handler = async (Request: NextApiRequest, Response: NextApiResponse) => {
    if(Request.method === "GET") {
        axios.get(config.apiURL + "/RequestAuthorizeDiscordLink").then((ApiRequest) => {
            Response.send(ApiRequest.data)
        }).catch((e) => {
            if(e) {
                Response.status(500).send({ error: "Omlouváme se, ale něco se pokazilo. Zkus to znovu později!", e: e })
            }
        })
    } else {
        Response.status(405)
    }
};

export default Handler;
