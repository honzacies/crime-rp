import { Message, OmitPartialGroupDMChannel } from "discord.js";

export default async function CrimeRolePlay(Message: OmitPartialGroupDMChannel<Message<boolean>>) {
    const TargetedString = "Crime RolePlay"
    const emoji = "<:crime:1284967838213345280>"
    
    if(Message.content === TargetedString) {
        try {
            await Message.react(emoji)
        } catch(e) {
            if(e) return
        }
    }
}