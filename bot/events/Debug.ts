import {Config, Console, Discord} from "../Index"

export default () => {
    Console.logDebug(`[Event] Debug event byl načten`)

    if(Config.ClientInfo.Debug) {
        Discord.on("debug", (DebugMessage) => {
            Console.logDebug(DebugMessage)
        })
    } else {
        return
    }
}