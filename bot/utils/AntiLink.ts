import { Message, OmitPartialGroupDMChannel } from "discord.js";
import axios from "axios";
import { Console } from "../Index"
import {ConfigSchema} from "../database/ConfigSchema";
import {TicketSchema} from "../database/TicketSchema";

export default async function AntiLink(Message: OmitPartialGroupDMChannel<Message<boolean>>) {
    const ClientConfig = await ConfigSchema.findOne()

    if(!ClientConfig) {
        Console.logError(`[AntiLink] Nenalezena konfigurace`)
    }

    const AntiLinkConfig = ClientConfig?.AntiLink

    if(!AntiLinkConfig || !AntiLinkConfig.isEnabled) return
    
    let Flagged = false
    const SplittedContent = Message.content.split(/[ +]/)

    // po rozdeleni stringu na array slovo po slovu kazde z techto slov zcheckneme pridanym regexem
    for (let CurrentlyCheckedString of SplittedContent) {
        // @ts-ignore
        const isInvite = CurrentlyCheckedString?.match(AntiLinkConfig.inviteCheckRegex)
        // @ts-ignore
        const isLink = CurrentlyCheckedString?.match(AntiLinkConfig.urlCheckRegex)

        // pokud je odkaz v ticketu ve kterych je to povoleno {
        if(AntiLinkConfig.disableInTickets === true) {
            const DoesTicketExist = await TicketSchema.findOne({ channelId: Message.channelId })
            if(DoesTicketExist?.ticketId) {
                return
            }
        }

        // pokud je odkaz v kanale ktery je povolen
        // @ts-ignore
        if(AntiLinkConfig?.allowLinksInChannels !== null && AntiLinkConfig?.allowLinksInChannels !== undefined && AntiLinkConfig?.allowLinksInChannels.includes(Message.channelId)) {
            return
        }

        if (isInvite && AntiLinkConfig?.flagOnlyInvites) {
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
                        if(AntiLinkConfig?.deleteMessage) {
                            Message.delete().catch(e => { if (e) return })
                        }
                    }
                }
            }
        } else {
            if(isLink && AntiLinkConfig?.flagAllLinks) {
                // pokud uz jsme uzivatele flaggli neni treba to delat znova
                if(Flagged) break
                Flagged = true

                if(AntiLinkConfig?.deleteMessage) {
                    Message.delete().catch(e => { if(e) return })
                }
            }
        }
    }
}