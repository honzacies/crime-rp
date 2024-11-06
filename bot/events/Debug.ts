import { Console, Discord } from "../Index"

export default () => {
    Console.logDebug(`[Event] Debug event byl načten`)
    
    Discord.on("debug", (DebugMessage) => {
        Console.logDebug(DebugMessage)
    })
}