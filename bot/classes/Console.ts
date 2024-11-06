import { Config } from "../Index"

export default class Console {
    constructor() {}

    logError(ErrorMessage: string) {
        console.log(`[✗] ${ErrorMessage}`)
    }

    logDebug(DebugMessage: string) {
        if(Config.ClientInfo.Debug) {
            console.log(`[🛠] ${DebugMessage}`)
        }
    }

    logMessage(LogMessage: string) {
        console.log(`[🗏] ${LogMessage}`)
    }

    logSuccess(SuccessMessage: string) {
        console.log(`[✓] ${SuccessMessage}`)
    }
}