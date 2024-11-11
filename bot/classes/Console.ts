import { Config } from "../Index"
import moment from "moment";

interface Messages {
    content: string,
    prefix: string,
    color: string
}

export default class Console {
    public MessagesArray: Messages[]

    constructor() {
        this.MessagesArray = []
    }

    logError(ErrorMessage: string) {
        console.log(`[✗] ${ErrorMessage}`)

        this.MessagesArray.push({
            content: `[✗] ${ErrorMessage}`,
            prefix: `[${moment().format("DD/MM/YYYY HH:mm:ss")}]`,
            color: "#ffffff"
        })
    }

    logDebug(DebugMessage: string) {
        if(Config.ClientInfo.Debug) {
            console.log(`[🛠] ${DebugMessage}`)

            this.MessagesArray.push({
                content: `[🛠] ${DebugMessage}`,
                prefix: `[${moment().format("DD/MM/YYYY HH:mm:ss")}]`,
                color: "#ffffff"
            })
        }
    }

    logMessage(LogMessage: string) {
        console.log(`[🗏] ${LogMessage}`)

        this.MessagesArray.push({
            content: `[🗏] ${LogMessage}`,
            prefix: `[${moment().format("DD/MM/YYYY HH:mm:ss")}]`,
            color: "#ffffff"
        })
    }

    logSuccess(SuccessMessage: string) {
        console.log(`[✓] ${SuccessMessage}`)

        this.MessagesArray.push({
            content: `[✓] ${SuccessMessage}`,
            prefix: `[${moment().format("DD/MM/YYYY HH:mm:ss")}]`,
            color: "#ffffff"
        })
    }
}