import { ActionRowBuilder, ButtonBuilder, ButtonInteraction, ButtonStyle, CategoryChannel, ChatInputCommandInteraction, EmbedBuilder, ModalBuilder, ModalSubmitInteraction, StringSelectMenuInteraction, TextChannel, TextInputBuilder, TextInputStyle } from "discord.js"
import { TicketSchema } from "../database/TicketSchema"
import { Console } from "../Index"

interface TicketRequestData {
    userId: string,
    guildId: string,
    category: string
}

const ValidCategories: any = {
    VseobecnaPodpora: "Všeobecná Podpora",
    NahlaseniHrace: "Nahlášení Hráče",
    NahlaseniClenaAT: "Nahlášení Člena AT",
    NahlaseniBugu: "Nahlášení Bugu",
    ZadostOFrakci: "Žádost o Frakci",
    ZadostOCK: "Žádost o CK",
    ZadostOVK: "Žádost o VK",
    Spoluprace: "Spolupráce",
    VIP: "VIP"
}

export async function ThrowQuestionModal(SelectMenuInteraction: StringSelectMenuInteraction) {
    const Modal = new ModalBuilder()
        .setCustomId(`TicketQuestionModal`)
        .setTitle(`Tvorba Ticketu`)

    const QuestionInput = new TextInputBuilder()
        .setCustomId(`TicketQuestionInput`)
        .setLabel(`Co potřebuješ?`)
        .setStyle(TextInputStyle.Paragraph)
        .setMaxLength(200)
        .setMinLength(10)
        .setRequired(true)

    const Row = new ActionRowBuilder<TextInputBuilder>()
    Row.addComponents(QuestionInput)

    Modal.addComponents(Row)

    await SelectMenuInteraction.showModal(Modal)
}

export async function CreateTicket(SelectMenuInteraction: StringSelectMenuInteraction, Response: string, TicketRequest: TicketRequestData | undefined, ModalInteraction: ModalSubmitInteraction) {
    const Category = TicketRequest?.category || "N/A"
    const TicketCategory = SelectMenuInteraction.guild?.channels.cache.get("1295371087412068504") as CategoryChannel

    const SupportRoles: string[] = []
    const TicketId = Number(0) + 1

    const PermissionOverwrites: any = []

    if (SupportRoles.length > 0) {
        SupportRoles.forEach((SupportRoleId) => {
            const SupportRole = SelectMenuInteraction.guild?.roles.cache.get(SupportRoleId)

            if (SupportRole) {
                PermissionOverwrites.push({
                    id: SupportRole.id,
                    allow: ['SendMessages', 'ViewChannel', 'AttachFiles', 'EmbedLinks', 'ReadMessageHistory']
                })
            }
        })
    }

    PermissionOverwrites.push({
        id: TicketRequest?.userId,
        allow: ['SendMessages', 'ViewChannel', 'AttachFiles', 'EmbedLinks', 'ReadMessageHistory']
    })

    const TicketChannel = await SelectMenuInteraction.guild?.channels.create({ name: `${SelectMenuInteraction.user.displayName}-${TicketId}-low`, permissionOverwrites: PermissionOverwrites.length > 0 ? PermissionOverwrites : undefined })

    if (TicketCategory) {
        await ModalInteraction.reply({content: `Byl ti vytvořen ticket: <#${TicketChannel?.id}>`, ephemeral: true})
        TicketChannel?.setParent(TicketCategory)
        TicketChannel?.setTopic(`Vytvořil <@${SelectMenuInteraction.user.id}>`)
    }

    if (TicketChannel) {
        const TicketData = {
            authorId: SelectMenuInteraction.user.id,
            channelId: TicketChannel.id,
            ticketId: TicketId,
            createdAt: TicketChannel.createdAt,
            priority: "low",
            isClosed: false,
            isDeleted: false,
            isOpened: true,
            category: TicketRequest?.category || "N/A",
            response: Response
        }

        await TicketSchema.create(TicketData)

        const TicketCreatedEmbed = new EmbedBuilder()
            .setTitle(`${ValidCategories[Category]}`)
            .setDescription([
                `**Co potřebuješ?**`,
                `\`\`\``,
                `${Response}`,
                `\`\`\``,
                `Vyčkej prosím na odpověď Admin Teamu.`
            ].join("\n"))
            .setFooter({ iconURL: SelectMenuInteraction.guild?.iconURL({ forceStatic: false }) || undefined, text: `${SelectMenuInteraction.guild?.name}` })
            .setColor(`#d4180b`)

        const CloseTicket = new ButtonBuilder()
            .setLabel(`Zavřít Ticket`)
            .setStyle(ButtonStyle.Danger)
            .setCustomId(`CloseTicket`)

        const TicketCreatedEmbedRow = new ActionRowBuilder<ButtonBuilder>()
            .addComponents(CloseTicket)

        TicketChannel?.send({ content: `<@${SelectMenuInteraction.user.id}>`, embeds: [TicketCreatedEmbed], components: [TicketCreatedEmbedRow] })
    } else {
        await SelectMenuInteraction.followUp({
            content: "Zdá se, že se vyskytl problém při vytváření ticketu... Chybu jsem nahlásil vývojáři, omlouvám se za způsobené potíže.",
            ephemeral: true
        })
    }
}

export async function CloseTicket(Interaction: ButtonInteraction | ChatInputCommandInteraction) {
    const Ticket = await TicketSchema.findOne({ channelId: Interaction.channelId })

    if (Ticket?.isClosed) {
        const NotClosedEmbed = new EmbedBuilder()
            .setTitle(`Close`)
            .setDescription(`Ticket je již uzavřen!`)
            .setColor("#d4180b")

        await Interaction.reply({embeds: [NotClosedEmbed], ephemeral: true})
        return
    }

    if (Interaction instanceof ChatInputCommandInteraction) {
        const ClosedEmbed = new EmbedBuilder()
            .setTitle(`Close`)
            .setDescription(`Ticket jsem na tvou žádost uzavřel ${Interaction.options.getString("reason", true) ? `z důvodu \`${Interaction.options.getString("reason", true)}\`` : ""}`.trim())
            .setColor("#d4180b")

        await Interaction.reply({embeds: [ClosedEmbed], ephemeral: true})
    }

    if (Ticket) {
        const TicketClosedEmbed = new EmbedBuilder()
            .setTitle(`Close`)
            .setDescription(`Ticket byl uzavřen uživatelem <@${Interaction.user.id}>`)
            .setColor("#d4180b")
            .setTimestamp()

        const OpenTicket = new ButtonBuilder()
            .setLabel(`Otevřít Ticket`)
            .setStyle(ButtonStyle.Primary)
            .setCustomId(`OpenTicket`)
        

        const TicketClosedEmbedRow = new ActionRowBuilder<ButtonBuilder>()
            .addComponents(OpenTicket)

        const TicketChannel = Interaction.channel as TextChannel
        await TicketChannel.send({embeds: [TicketClosedEmbed], components: [TicketClosedEmbedRow]})

        const TicketData = await TicketSchema.findOne({ channelId: TicketChannel.id })
        const TicketCreator = TicketChannel.guild.members.cache.get(TicketData?.authorId || "")

        if (TicketCreator) {
            TicketChannel.permissionOverwrites.edit(TicketCreator, {
                ViewChannel: false,
                ReadMessageHistory: false
            }).catch(e => {
                if (e) {
                    Console.logError(`${e}`)
                }
            })
        }

        await TicketSchema.findOneAndUpdate({ channelId: Interaction.channelId }, { isClosed: true, isOpened: false })
    } else {
        return
    }
}

export async function OpenTicket(Interaction: ButtonInteraction | ChatInputCommandInteraction) {
    const Ticket = await TicketSchema.findOne({ channelId: Interaction.channelId })

    if (Ticket?.isOpened) {
        const NotOpenedEmbed = new EmbedBuilder()
            .setTitle(`Open`)
            .setDescription(`Ticket je již otevřen!`)
            .setColor("#d4180b")

        await Interaction.reply({embeds: [NotOpenedEmbed], ephemeral: true})
        return
    }

    if (Interaction instanceof ChatInputCommandInteraction) {
        const OpenedEmbed = new EmbedBuilder()
            .setTitle(`Open`)
            .setDescription(`Ticket jsem na tvou žádost otevřel ${Interaction.options.getString("reason", true) ? `z důvodu \`${Interaction.options.getString("reason", true)}\`` : ""}`.trim())
            .setColor("#d4180b")

        await Interaction.reply({embeds: [OpenedEmbed], ephemeral: true})
    }

    if (Ticket) {
        const TicketOpenedEmbed = new EmbedBuilder()
            .setTitle(`Open`)
            .setDescription(`Ticket byl otevřen uživatelem <@${Interaction.user.id}>`)
            .setColor("#d4180b")
            .setTimestamp()

        const CloseTicket = new ButtonBuilder()
            .setLabel(`Zavřít Ticket`)
            .setStyle(ButtonStyle.Danger)
            .setCustomId(`CloseTicket`)

        const TicketOpenedEmbedRow = new ActionRowBuilder<ButtonBuilder>()
            .addComponents(CloseTicket)

        const TicketChannel = Interaction.channel as TextChannel
        await TicketChannel.send({embeds: [TicketOpenedEmbed], components: [TicketOpenedEmbedRow]})

        const TicketData = await TicketSchema.findOne({ channelId: TicketChannel.id })
        const TicketCreator = TicketChannel.guild.members.cache.get(TicketData?.authorId || "")

        if (TicketCreator) {
            TicketChannel.permissionOverwrites.edit(TicketCreator, {
                ViewChannel: true,
                ReadMessageHistory: true
            }).catch(e => {
                if (e) {
                    Console.logError(`${e}`)
                }
            })
        }

        await TicketSchema.findOneAndUpdate({ channelId: Interaction.channelId }, { isClosed: false, isOpened: true })
    } else {
        return
    }
}