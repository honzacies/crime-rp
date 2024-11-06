import axios from 'axios';
import type { NextApiRequest, NextApiResponse } from 'next';
import config from "../config.json"
import {getCookieFromSrc} from "@/app/utils/CookieManager";

const Handler = async (Request: NextApiRequest, Response: NextApiResponse) => {
    if (Request.method === "POST") {
        // pokud nejsou cookies
        if(!Request.headers.cookie) {
            return Response.send(400)
        }

        // pokud neni UAT
        if(getCookieFromSrc("UAT", Request.headers.cookie) === null) {
            return Response.send(401)
        }

        // extrakce dat
        if(!Request.body || !Request.body.b || !Request.body.o || !Request.body.d) {
            return Response.send(400)
        }

        // postovani requestu
        const UAT = getCookieFromSrc("UAT", Request.headers.cookie)

        axios.post(config.apiURL + "/RequestSession", {
            token: UAT,
            collectedData: {
                browser: Request.body.b,
                os: Request.body.o,
                deviceType: Request.body.d,
                ipAddress: Request.headers['x-forwarded-for'] || Request.socket.remoteAddress
            }
        }).then((ApiRequest) => {
            Response.setHeader('Set-Cookie', `sId=${ApiRequest.data.sessionToken}; Path=/; Max-Age=${60 * 60 * 24 * 365 * 10}; SameSite=Lax`);
            Response.end();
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
