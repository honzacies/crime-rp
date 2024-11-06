import { EmbedBuilder, Message, OmitPartialGroupDMChannel } from "discord.js"
import { Console, Discord } from "../Index"
import { randomBytes } from "node:crypto"
import { UserSchema } from "../database/UserSchemas"

interface AntiGhostPingConfig {
    isEnabled: boolean
    whenFlag: number,
    whenFlagUserMentions: number,
    whenFlagAtLeastMentions: number,
    muteUser: boolean,
    whenMute: number,
    muteReason: string,
    muteDurationMinutes: number,
    sendWarningEmbed: boolean
}

export const AntiGhostPingConfig: AntiGhostPingConfig = {
    isEnabled: true,
    whenFlag: 2,
    whenFlagUserMentions: 2,
    whenFlagAtLeastMentions: 2,
    sendWarningEmbed: true,
    muteUser: true,
    whenMute: 3,
    muteReason: "Uživatel ghost pingoval 3x po sobě během jednoho dne.",
    muteDurationMinutes: 15
}

export default async function AntiGhostPing(Message: OmitPartialGroupDMChannel<Message<boolean>>) {
    if(!AntiGhostPingConfig.isEnabled) return

    // vezmeme si pro jistotu TimeSent hned na zacatku
    const TimeSent = new Date()

    // pokud jsou ve zprave alespon whenFlagUserMentions zminky uzivatele
    if (Message.mentions.users.size >= AntiGhostPingConfig.whenFlagUserMentions) {
        // zmapujeme MentionedUsers
        const MentionedUsers = Message.mentions.users.map(User => ({ id: User.id, bot: User.bot }))

        // pokud neni zadny zadny uzivatel nerovnajici se s Message.author.id, uzivatel oznacil sebe
        if (MentionedUsers.filter(User => User.id !== Message.author.id).length === 0) {
            return
        }

        // pokud uzivatel oznacil ve zprave aspon whenFlagAtLeastMentions
        if (MentionedUsers.filter(User => !User.bot).length > AntiGhostPingConfig.whenFlagAtLeastMentions) {
            // mazeme zpravu po uzivateli
            Message.delete().catch(e => { if (e) return })

            // updatujeme pocet ghostpingu
            let GhostPings: any[] = []

            const OldGhostPings = Discord.GhostPings.get(Message.author.id)

            // pokud existuji stare ghostpingy, pridame je do array, ktery ted budeme updatovat
            if (OldGhostPings) {
                GhostPings = [...OldGhostPings]
            }

            // prepisujeme Discord.GhostPings
            GhostPings.push({
                time: TimeSent,
                message: Message.content,
                channelId: Message.channel.id,
                userId: Message.author.id,
                ghostPingId: randomBytes(4).toString("hex")
            })

            Discord.GhostPings.set(Message.author.id, GhostPings)

            // pokud dosahl whenMute poctu ghost pingu
            if (GhostPings.length === AntiGhostPingConfig.whenMute && AntiGhostPingConfig.muteUser) {
                // dame uzivateli mute
                Message.member?.timeout(AntiGhostPingConfig.muteDurationMinutes * 60 * 1000, AntiGhostPingConfig.muteReason).catch((e) => {
                    if (e) {
                        Console.logError(`[AntiGhostPing] Nelze udělit timeout pro ${Message.author.id}: ${e}`)
                    }
                })

                // informujeme uzivatele o tom ze dostal mute
                let TimeoutEmbed = new EmbedBuilder()
                    .setTitle(`Timeout`)
                    .setDescription(`Dostal jsi timeout na \`${AntiGhostPingConfig.muteDurationMinutes} minut\`.\n**Důvod:** \`${AntiGhostPingConfig.muteReason}\``)
                    .setColor("#d4180b")
                    .setFooter({ iconURL: Message.author.displayAvatarURL({ forceStatic: false }), text: `${Message.author.username} [${Message.author.id}]` })

                Message.author.send({ embeds: [TimeoutEmbed] }).catch(e => {
                    if (e) return
                })

                // napiseme si punishment do databaze
                try {
                    // pridavame dany pocet minut k datu ktery pote zapiseme do db
                    const ExpireDate = new Date()
                    ExpireDate.setMinutes(ExpireDate.getMinutes() + AntiGhostPingConfig.muteDurationMinutes)

                    // zapisujeme punishment do db
                    const Punishment = {
                        type: "Timeout",
                        reason: "GhostPing",
                        date: new Date(),
                        expires: ExpireDate
                    }

                    await UserSchema.updateOne({ userId: Message.author.id }, { $push: { 'punishments.history': Punishment } })
                } catch (e) {

                    // kdyz se punishment nezapise
                    if (e) {
                        Console.logDebug(`[MessageCreate -> antiGhostPing -> MongoDB] Chyba při zapisování trestu: ${e}`)
                    }
                }
                return
            }

            // varujeme pouze uzivatele
            if (AntiGhostPingConfig.sendWarningEmbed) {
                // nase embed zprava
                let WarningEmbed = new EmbedBuilder()
                    .setTitle(`Varování`)
                    .setDescription(`Je zakázáno zmíňovat velký počet uživatelů najednou na našem serveru. Pokud toto budeš dělat opakovaně, bude ti udělen mute.`)
                    .setColor("#d4180b")
                    .setTimestamp()
                    .setFooter({ iconURL: Message.author.displayAvatarURL({ forceStatic: false }), text: `${Message.author.username} [${Message.author.id}]` })
                
                // posleme zpravu
                Message.author.send({ embeds: [WarningEmbed] }).catch((e) => { if (e) return })
            }

            // smazeme poslednich par zprav po uzivateli
            const Messages = await Message.channel.messages.fetch({ limit: 20 })

            for (const OldMessage of Messages.toJSON()) {
                // pokud id odesilatele je rovno id uzivatele, smaz zpravu
                if (OldMessage.author.id === Message.author.id) {
                    OldMessage.delete().catch((e) => { if (e) return })
                }
            }
        }
        return
    }
}