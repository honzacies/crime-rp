import { Request, Response } from "express";

export default function (Request: Request, Response: Response) {
    Response.status(200).send({
        clientUpdate: {
            status: {
                clientKilled: true
            }
        }
    })
    return process.exit(0)
}
