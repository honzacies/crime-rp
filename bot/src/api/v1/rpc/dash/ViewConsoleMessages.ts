import { Server, Logger } from "../../../../Index";
import { Request, Response } from "express";

export default async function (Request: Request, Response: Response) {
    return Response.status(200).send({
        clientUpdate: {
            console: await Logger.GetLoggedMessages()
        }
    });
}