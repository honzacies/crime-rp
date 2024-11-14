import { ActionRowBuilder, ChatInputCommandInteraction, EmbedBuilder, SlashCommandBuilder, StringSelectMenuBuilder, StringSelectMenuOptionBuilder, TextChannel } from "discord.js"
import { Console } from "../Index"

export = {
    SlashCommandBuilder: new SlashCommandBuilder()
        .setName("send-ticket-panel")
        .setDescription("Odešle ticket panel."),
    Category: "General",
    Callback: async (Interaction: ChatInputCommandInteraction) => {
        // pokud member nema dev nebo mgmt roli
        // @ts-ignore
        if(!(Interaction.member?.roles.cache.has("1283535025706500128") || Interaction.member?.roles.cache.has("1285605259426795521"))) {
            const NoPermissionsEmbed = new EmbedBuilder()
                .setTitle("Nemáš Oprávnění")
                .setDescription(`K tomuto příkazu nemáš přístup, zkus to prosím jindy!`)
                .setColor("#d4180b")
                .setFooter({ text: "Crime RolePlay", iconURL: Interaction.guild?.iconURL({ forceStatic: false }) || undefined })
            Interaction.reply({ embeds: [NoPermissionsEmbed], ephemeral: true })
            return
        }

        const TicketPanelEmbed = new EmbedBuilder()
            .setTitle(`Ticket Systém`)
            .setDescription(`Klikněte pro výběr kategorie ticketu.`)
            .setColor("#d4180b")
            .setFooter({ text: "Crime RolePlay", iconURL: Interaction.guild?.iconURL({ forceStatic: false }) || undefined })

        const TicketPanelSelector = new StringSelectMenuBuilder()
            .setCustomId("TicketCreationSelector")
            .setPlaceholder("Výběr Ticketu")
            .addOptions(
                new StringSelectMenuOptionBuilder()
                    .setLabel("Všeobecná Podpora")
                    .setEmoji("🎟️")
                    .setDescription("Klikněte pro otevření ticketu.")
                    .setValue("CreateTicket_VseobecnaPodpora"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Nahlášení Hráče")
                    .setEmoji("👥")
                    .setDescription("Klikněte pro otevření ticketu.")
                    .setValue("CreateTicket_NahlaseniHrace"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Nahlášení Člena AT")
                    .setEmoji("👮")
                    .setDescription("Klikněte pro otevření ticketu.")
                    .setValue("CreateTicket_NahlaseniClenaAT"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Nahlášení Bugu")
                    .setEmoji("🐛")
                    .setDescription("Klikněte pro otevření ticketu.")
                    .setValue("CreateTicket_NahlaseniBugu"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Žádost O Frakci")
                    .setEmoji("🌆")
                    .setDescription("Klikněte pro otevření ticketu.")
                    .setValue("CreateTicket_ZadostOFrakci"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Žádost O CK")
                    .setEmoji("💀")
                    .setDescription("Klikněte pro otevření ticketu.")
                    .setValue("CreateTicket_ZadostOCK"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Žádost O VK")
                    .setEmoji("🚗")
                    .setDescription("Klikněte pro otevření ticketu.")
                    .setValue("CreateTicket_ZadostOVK"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("Spolupráce")
                    .setEmoji("🤝")
                    .setDescription("Klikněte pro otevření ticketu.")
                    .setValue("CreateTicket_Spoluprace"),
                new StringSelectMenuOptionBuilder()
                    .setLabel("VIP")
                    .setEmoji("💎")
                    .setDescription("Klikněte pro otevření ticketu.")
                    .setValue("CreateTicket_VIP"),
            )

        const TicketPanelRow = new ActionRowBuilder<StringSelectMenuBuilder>()
            .addComponents(TicketPanelSelector)

        const Channel = Interaction.channel as TextChannel
        Channel.send({ embeds: [TicketPanelEmbed], components: [TicketPanelRow] }).then(() => {
            Console.logMessage(`[SendTicketPanel -> Callback] Odeslal jsem panel do ${Channel.id} (${Channel.guildId})`)
        }).catch((e) => {
            Console.logMessage(`[SendTicketPanel -> Callback] Chyba při odesílání panelu: ${e}`)
        })

        const Dowy = Interaction.guild?.members.cache.get("624614621273128990")

        const TicketPanelEmbedDowySpecialOne = new EmbedBuilder()
            .setAuthor({ name: `${Dowy?.displayName}`, iconURL: `${Dowy?.displayAvatarURL({ forceStatic: false })}` })
            .setTitle(`Potřebný počet lidí do frakce`)
            .setDescription([
                `> *Státní Složka*`,
                `- 10`,
                `\u200b`,
                `> *Jiná legální frakce*`,
                `- 5`,
                `\u200b`,
                `> *Neutrální Frakce*`,
                `- 5`,
                `\u200b`,
                `> *Nelegální Frakce*`,
                `- 7`,
                `\u200b`,
            ].join("\n"))
            .setColor("#d4180b")
            .setFooter({ text: "Crime RolePlay", iconURL: Interaction.guild?.iconURL({ forceStatic: false }) || undefined })

        const TicketPanelEmbedDowySpecialTwo = new EmbedBuilder()
            .setTitle(`Ticket Systém`)
            .setDescription(`Klikněte pro výběr kategorie ticketu.`)
            .setColor("#d4180b")
            .setFooter({ text: "Crime RolePlay", iconURL: Interaction.guild?.iconURL({ forceStatic: false }) || undefined })

        Channel.send({ embeds: [TicketPanelEmbedDowySpecialOne] })
        Channel.send({ embeds: [TicketPanelEmbedDowySpecialTwo] })
    }
}