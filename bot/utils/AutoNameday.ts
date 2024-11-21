import {ConfigSchema} from "../database/ConfigSchema";
import {Console, Discord} from "../Index";
import {EmbedBuilder, TextChannel} from "discord.js";
import moment from "moment";
import axios from "axios";
import Config from "../json/Config.json"

interface NamedayRequestResponse {
    "day": number,
    "month": number,
    "nameday": {
        "at": string,
        "bg": string,
        "cz": string,
        "de": string,
        "dk": string,
        "ee": string,
        "es": string,
        "fi": string,
        "fr": string,
        "gr": string,
        "hr": string,
        "hu": string,
        "it": string,
        "lt": string,
        "lv": string,
        "pl": string,
        "ru": string,
        "se": string,
        "sk": string,
        "us": string
    }
}

export default async function AutoNameday() {
    const ClientConfig = await ConfigSchema.findOne();

    if (!ClientConfig) {
        Console.logError(`[AutoNameday] Konfigurace nenalezena`)
        return
    }

    const AutoNamedayConfig = ClientConfig.AutoNameday
    const RolesConfig = ClientConfig?.Roles

    if (AutoNamedayConfig && AutoNamedayConfig.isEnabled) {
        const Channel = Discord.channels.cache.get(AutoNamedayConfig.channelId) as TextChannel;
        const WhitelistRole = Channel.guild.roles.cache.get(RolesConfig?.whitelistedRoleId || "");

        axios.get(Config.ClientInfo.NameDayApiURL).then(async (Response) => {
            const NamedayResponse = Response.data as NamedayRequestResponse;

            function replacePlaceholders(message: string) {
                const replacements: { [key: string]: any } = {
                    "{CurrentGuildName}": Channel.guild.name,
                    "{CurrentGuildId}": Channel.guild.id,
                    "{CurrentGuildAllCount}": Channel.guild.memberCount,
                    "{CurrentGuildMemberCount}": Channel.guild.members.cache.filter(member => !member.user.bot).size,
                    "{CurrentGuildBoostCount}": Channel.guild.premiumSubscriptionCount,
                    "{CurrentGuildBotCount}": Channel.guild.members.cache.filter(member => member.user.bot).size,
                    "{CurrentGuildIconUrl}": Channel.guild.iconURL({forceStatic: true, extension: "webp"}) || null,
                    "{CurrentGuildOwnerMention}": `<@${Channel.guild.ownerId}>`,
                    "{CurrentGuildOwnerId}": Channel.guild.ownerId,
                    "{WhitelistedRoleName}": `<@${WhitelistRole?.id}>`,
                    "{WhitelistedRoleId}": WhitelistRole?.id,
                    "{WhitelistedRoleMemberCount}": WhitelistRole?.members.size,
                    "{Day}": moment().format("DD"),
                    "{Month}": moment().format("MM"),
                    "{Year}": moment().format("YYYY"),
                    "{NamedayAt}": NamedayResponse.nameday.at,
                    "{NamedayBg}": NamedayResponse.nameday.bg,
                    "{NamedayCz}": NamedayResponse.nameday.cz,
                    "{NamedayDe}": NamedayResponse.nameday.de,
                    "{NamedayDk}": NamedayResponse.nameday.dk,
                    "{NamedayEe}": NamedayResponse.nameday.ee,
                    "{NamedayEs}": NamedayResponse.nameday.es,
                    "{NamedayFi}": NamedayResponse.nameday.fi,
                    "{NamedayFr}": NamedayResponse.nameday.fr,
                    "{NamedayGr}": NamedayResponse.nameday.gr,
                    "{NamedayHr}": NamedayResponse.nameday.hr,
                    "{NamedayHu}": NamedayResponse.nameday.hu,
                    "{NamedayIt}": NamedayResponse.nameday.it,
                    "{NamedayLt}": NamedayResponse.nameday.lt,
                    "{NamedayLv}": NamedayResponse.nameday.lv,
                    "{NamedayPl}": NamedayResponse.nameday.pl,
                    "{NamedayRu}": NamedayResponse.nameday.ru,
                    "{NamedaySe}": NamedayResponse.nameday.se,
                    "{NamedaySk}": NamedayResponse.nameday.sk,
                    "{NamedayUs}": NamedayResponse.nameday.us,
                }

                return message.replace(/{(.*?)}/g, (match) => {
                    return replacements[match] || match;
                });
            }

            if (Channel) {
                if (AutoNamedayConfig?.namedayMessage?.classic?.send) {
                    await Channel.send({content: replacePlaceholders(AutoNamedayConfig?.namedayMessage?.classic?.content)})
                } else {
                    const NamedayEmbed = new EmbedBuilder()
                        .setTitle(replacePlaceholders(AutoNamedayConfig?.namedayMessage?.embed?.title || ""))
                        .setDescription(replacePlaceholders(AutoNamedayConfig?.namedayMessage?.embed?.description || ""))
                        .setColor(`#${AutoNamedayConfig?.namedayMessage?.embed?.color}`)
                        .setFooter({
                            iconURL: AutoNamedayConfig?.namedayMessage?.embed?.footer?.iconUrl ? replacePlaceholders(AutoNamedayConfig?.namedayMessage?.embed?.footer?.iconUrl) : undefined,
                            text: AutoNamedayConfig?.namedayMessage?.embed?.footer?.text ? replacePlaceholders(AutoNamedayConfig?.namedayMessage?.embed?.footer?.text) : ""
                        })

                    if (AutoNamedayConfig?.namedayMessage?.embed?.timestamp) {
                        NamedayEmbed.setTimestamp()
                    }

                    await Channel.send({embeds: [NamedayEmbed]})
                }
            }
        })
    }
}