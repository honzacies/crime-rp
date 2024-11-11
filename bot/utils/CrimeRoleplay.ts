import { Message, OmitPartialGroupDMChannel } from "discord.js";
import {Console} from "../Index";
import {ConfigSchema} from "../database/ConfigSchema";

export default async function CrimeRolePlay(Message: OmitPartialGroupDMChannel<Message<boolean>>) {
    const ClientConfig = await ConfigSchema.findOne();

    if(!ClientConfig) {
        Console.logError(`[Crime RolePlay] Konfigurace nenalezena`)
        return
    }

    const CrimeRolePlayConfig = ClientConfig?.CrimeRoleplay
    
    if(Message.content === CrimeRolePlayConfig?.targetedString) {
        try {
            if(CrimeRolePlayConfig?.emoji) {
                await Message.react(CrimeRolePlayConfig?.emoji)
            }
        } catch(e) {
            if(e) return
        }
    }
}