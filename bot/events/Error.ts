import { Console, Discord } from "../Index"

export default () => {
    Console.logDebug(`[Event] Error event byl načten`)
    
    Discord.on("error", (ErrorMessage) => {
        Console.logError(`{ name: ${ErrorMessage.name}, message: ${ErrorMessage.message}, stack: ${ErrorMessage.stack} } } }`)
    })
}