import { Console, Discord } from "../Index"

export default () => {
    Console.logDebug(`[Event] InviteDelete event byl načten`)
    
    Discord.on("inviteDelete", (Invite) => {
        Console.logMessage(`[InviteDelete] Mažu uloženou pozvánku ${Invite.code} ze serveru ${Invite.guild?.name} [${Invite.guild?.id}]`)
        Discord.Invites.delete(Invite.code)
    })
}