import express from "express"
import bodyParser from "body-parser"
import Session from "./Session";

interface ValidState {
    valid: boolean,
    state: string,
    status: string,
    details: any,
    deviceId: string
}

// vytvorime server
const ExpressServer = express()
const DiscordValidStates: Map<string, ValidState> = new Map()
const ServerSessions: Map<string, Session> = new Map()

// konfigurace serveru
ExpressServer.use(bodyParser.json())
ExpressServer.disable("x-powered-by")

export {
    express as Express,
    ExpressServer as ExpressServer,
    DiscordValidStates as DiscordValidStates,
    ServerSessions as ServerSessions,
}