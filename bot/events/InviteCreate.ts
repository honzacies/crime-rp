import { Collection, Invite } from "discord.js"
import { Console, Discord } from "../Index"

type InviteCollectionType = Collection<string, Invite>

export default () => {
    Console.logDebug(`[Event] InviteCreate event byl načten`)
    
    Discord.on("inviteCreate", (Invite) => {
        Console.logMessage(`[InviteCreate] Ukládám novou pozvánku ${Invite.code} ze serveru ${Invite.guild?.name} [${Invite.guild?.id}]`)
        const InviteCollection: InviteCollectionType = new Collection()
        InviteCollection.set(Invite.code, Invite)
        Discord.Invites.set(Invite.code, InviteCollection)
    })
}