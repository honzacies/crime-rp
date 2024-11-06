import { ActionRowBuilder, ChatInputCommandInteraction, EmbedBuilder, SlashCommandBuilder, StringSelectMenuBuilder, StringSelectMenuOptionBuilder, TextChannel } from "discord.js"
import { Console } from "../Index"

export = {
    SlashCommandBuilder: new SlashCommandBuilder()
        .setName("send-ticket-panel")
        .setDescription("Odešle ticket panel."),
    Category: "General",
    Callback: async (Interaction: ChatInputCommandInteraction) => {
        const TicketPanelEmbed = new EmbedBuilder()
            .setTitle(`Ticket Systém`)
            .setDescription(`Klikněte níže na "Výběr Kategorie" pro výběr kategorie ticketu.`)
            .setColor("#d4180b")
            .setFooter({ text: "Crime RolePlay", iconURL: Interaction.guild?.iconURL({ forceStatic: false }) || undefined })

        const TicketPanelSelector = new StringSelectMenuBuilder()
            .setCustomId("TicketCreationSelector")
            .setPlaceholder("Výběr Ticketu")
            .addOptions(
                new StringSelectMenuOptionBuilder()
                    .setLabel("Všeobecná Podpora")
                    .setDescription("Klikněte pro zvolení této kategorie a vytvoření ticketu.")
                    .setValue("CreateTicket_VseobecnaPodpora"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Nahlášení Hráče")
                    .setDescription("Klikněte pro zvolení této kategorie a vytvoření ticketu.")
                    .setValue("CreateTicket_NahlaseniHrace"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Nahlášení Člena AT")
                    .setDescription("Klikněte pro zvolení této kategorie a vytvoření ticketu.")
                    .setValue("CreateTicket_NahlaseniClenaAT"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Nahlášení Bugu")
                    .setDescription("Klikněte pro zvolení této kategorie a vytvoření ticketu.")
                    .setValue("CreateTicket_NahlaseniBugu"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Žádost O Frakci")
                    .setDescription("Klikněte pro zvolení této kategorie a vytvoření ticketu.")
                    .setValue("CreateTicket_ZadostOFrakci"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Žádost O CK")
                    .setDescription("Klikněte pro zvolení této kategorie a vytvoření ticketu.")
                    .setValue("CreateTicket_ZadostOCK"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Žádost O VK")
                    .setDescription("Klikněte pro zvolení této kategorie a vytvoření ticketu.")
                    .setValue("CreateTicket_ZadostOVK"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Spolupráce")
                    .setDescription("Klikněte pro zvolení této kategorie a vytvoření ticketu.")
                    .setValue("CreateTicket_Spoluprace"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("VIP")
                    .setDescription("Klikněte pro zvolení této kategorie a vytvoření ticketu.")
                    .setValue("CreateTicket_VIP"),
            )

        const TicketPanelRow = new ActionRowBuilder<StringSelectMenuBuilder>()
            .addComponents(TicketPanelSelector)

        const Channel = Interaction.channel as TextChannel
        Channel.send({ embeds: [TicketPanelEmbed], components: [TicketPanelRow] }).then(() => {
            Console.logDebug(`[SendTicketPanel -> Callback] Odeslal jsem panel do ${Channel.id} (${Channel.guildId})`)
        }).catch((e) => {
            Console.logDebug(`[SendTicketPanel -> Callback] Chyba při odesílání panelu: ${e}`)
        })
    }
}