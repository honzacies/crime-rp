import { Message, OmitPartialGroupDMChannel } from "discord.js";
import axios from "axios";

interface AntiLinkConfig {
    isEnabled: boolean,
    muteUser: boolean,
    deleteMessage: boolean,
    inviteCheckRegex: RegExp,
    urlCheckRegex: RegExp,
    flagInvites: boolean,
    flagEveryOtherLink: boolean,
    minimalFlagsBeforeMute: number,
    disableInTickets: boolean,
    allowLinksInChannels: string[],
    allowInvitesInChannels: string[]
}

export const AntiLinkConfig: AntiLinkConfig = {
    isEnabled: true,
    muteUser: true,
    deleteMessage: true,
    inviteCheckRegex: /(?:https?:\/\/)?(?:discord\.gg|discord\.me|top\.gg|disboard\.org|discordservers\.com|discordlist\.gg|discordapp\.com|discordhub\.com|discord\.st|discor\.gg|discord\.com\/invite\/[a-zA-Z0-9]+)/,
    urlCheckRegex: /^https?:\/\/[^\s\/$.?#].\S*$/,
    flagInvites: true,
    flagEveryOtherLink: true,
    minimalFlagsBeforeMute: 3,
    disableInTickets: true,
    allowLinksInChannels: ["1284265352439660607", "1283535371291856917", "1283535373607374941"],
    allowInvitesInChannels: []
}

export default async function AntiLink(Message: OmitPartialGroupDMChannel<Message<boolean>>) {
    if(!AntiLinkConfig.isEnabled) return
    
    let Flagged = false
    const SplittedContent = Message.content.split(/[ +]/)

    // po rozdeleni stringu na array slovo po slovu kazde z techto slov zcheckneme pridanym regexem
    for (let CurrentlyCheckedString of SplittedContent) {
        const isInvite = CurrentlyCheckedString?.match(AntiLinkConfig.inviteCheckRegex)
        const isLink = CurrentlyCheckedString?.match(AntiLinkConfig.urlCheckRegex)

        if (isInvite && AntiLinkConfig.flagInvites) {

            // pokud uz jsme uzivatele flaggli neni treba to delat znova
            if (Flagged) break;
            Flagged = true

            // pokud se string matchuje s klasickym discord invitem, zchecknem o jaky server se jedna
            const isDiscordInvite = CurrentlyCheckedString?.replace("http://", "").replace("https://", "").match(/(?:discord\.gg\/|discord\.com\/invite\/)([a-zA-Z0-9]+)/)

            if (isDiscordInvite) {
                const Request = await axios.get(`https://discord.com/api/v9/invites/${CurrentlyCheckedString.includes("discord.gg") ? CurrentlyCheckedString.split("discord.gg/")[1] : CurrentlyCheckedString.split("discord.com/invite")[1]}`, { headers: { "Content-Type": "application/json" } })

                // ofc ne vzdy muze byt invite platny tak to zchechneme tady pro jistotu
                if (Request.status === 200) {
                    const ServerData = Request.data as any
                    if (ServerData.guild_id && ServerData.guild_id !== Message.guildId) {
                        if(AntiLinkConfig.deleteMessage) {
                            Message.delete().catch(e => { if (e) return })
                        }
                    }
                }
            }
        } else {
            if(isLink && AntiLinkConfig.flagEveryOtherLink) {
                
                // pokud uz jsme uzivatele flaggli neni treba to delat znova
                if(Flagged) break
                Flagged = true

                if(AntiLinkConfig.deleteMessage) {
                    Message.delete().catch(e => { if(e) return })
                }
            }
        }
    }
}