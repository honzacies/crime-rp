// pages/api/proxy.ts
import type { NextApiRequest, NextApiResponse } from 'next';
import axios from 'axios';
import Config from "../config.json"

type Data = {
    error?: string;
    [key: string]: any; // Allow any other data from the target API
};

export default async function Handler(
    req: NextApiRequest,
    res: NextApiResponse<Data>
) {
    // Check if the request method is POST
    if (req.method !== 'POST') {
        return res.status(405).json({ error: 'Method Not Allowed' });
    }

    try {
        const { body, headers } = req;
        const cookie = headers.cookie;

        const response = await axios.post(`${Config.apiURL}/API`, body, {
            headers: {
                Cookie: cookie,
                Authorization: headers.authorization ? atob(headers.authorization) : undefined,
                'Content-Type': 'application/json',
            },
        });

        res.status(response.status).json(response.data);
    } catch (error: any) {
        let errorCode = 500;
        let errorMessage = 'Internal Server Error';

        if (axios.isAxiosError(error)) {
            if (error.response) {
                errorCode = error.response.status;
                errorMessage = error.response.data?.error || error.response.data;
            } else if (error.request) {
                errorMessage = 'Žádná odpověď z druhé strany';
            } else {
                errorMessage = error.message;
            }
        } else {
            errorMessage = error.message;
        }

        res.status(errorCode).json({ error: errorMessage });
    }
}