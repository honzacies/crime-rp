import axios from 'axios';
import type {NextApiRequest, NextApiResponse} from 'next';
import config from "../config.json"

const Handler = async (Request: NextApiRequest, Response: NextApiResponse) => {
    if(Request.method === "GET") {
        if (Request.headers.cookie) {
            axios.get(config.apiURL + "/RequestHandleSteamLink" + "?" + Request.url?.split("?")[1], {headers: { cookie: Request.headers.cookie }})
                .then((ApiResponse) => {
                    Response.status(ApiResponse.status).send(ApiResponse.data)
                })
                .catch(() => {
                    Response.status(500).redirect("/")
                })
        } else {
            Response.redirect("/")
        }
    } else {
        Response.status(405).end()
    }
};

export default Handler;