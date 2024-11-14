import { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js"
import {AddMemberToTicket, CloseTicket, OpenTicket, RemoveMemberFromTicket} from "../utils/TicketHandler"
import {ConfigSchema} from "../database/ConfigSchema";

export = {
    SlashCommandBuilder: new SlashCommandBuilder()
        .setName("ticket")
        .setDescription(`Všechny příkazy kategorie "Tickets"`)
        .addSubcommand(Subcommand => 
            Subcommand
                .setName("close")
                .setDescription(`Uzavře ticket`)
                .addStringOption(Option => 
                    Option
                        .setName("reason")
                        .setDescription("Důvod uzavření ticketu")
                        .setRequired(false)
                        .setMinLength(5)
                        .setMaxLength(150)
                )
        )
        .addSubcommand(Subcommand => 
            Subcommand
                .setName("open")
                .setDescription(`Otevře ticket`)
                .addStringOption(Option => 
                    Option
                        .setName("reason")
                        .setDescription("Důvod otevření ticketu")
                        .setRequired(false)
                        .setMinLength(5)
                        .setMaxLength(150)
                )
        )
        .addSubcommand(Subcommand => 
            Subcommand
                .setName("add-member")
                .setDescription(`Přidá člena do ticketu`)
                .addUserOption(Option =>
                    Option
                        .setName("member")
                        .setDescription("@ membera, kterého mám přidat")
                        .setRequired(true)
                )
                .addStringOption(Option => 
                    Option
                        .setName("reason")
                        .setDescription("Důvod přidání člena do ticketu")
                        .setRequired(false)
                        .setMinLength(5)
                        .setMaxLength(150)
                )
        )
        .addSubcommand(Subcommand => 
            Subcommand
                .setName("remove-member")
                .setDescription(`Odebere člena z ticketu`)
                .addUserOption(Option =>
                    Option
                        .setName("member")
                        .setDescription("@ membera, kterého mám odebrat")
                        .setRequired(true)
                )
                .addStringOption(Option => 
                    Option
                        .setName("reason")
                        .setDescription("Důvod odebrání člena z ticketu")
                        .setRequired(false)
                        .setMinLength(5)
                        .setMaxLength(150)
                )
        ),
    Category: "Tickets",
    Callback: async (Interaction: ChatInputCommandInteraction) => {
        const SubcommandName = Interaction.options.getSubcommand(true)
        const ClientConfig = await ConfigSchema.findOne()

        if(SubcommandName === "close") {
            if(ClientConfig?.Tickets?.supportRoles) {
                for (const SupportRole of ClientConfig?.Tickets?.supportRoles) {
                    // @ts-ignore
                    if (Interaction.member?.roles.cache.has(SupportRole)) {
                        await CloseTicket(Interaction)
                        break;
                    }
                }

                Interaction.reply({ content: "jo bot" })
            }
        }
        if(SubcommandName === "open") {
            await OpenTicket(Interaction)
        }
        if(SubcommandName === "add-member") {
            const SubcommandMember = Interaction.options.getUser("member", true)
            const SubcommandReason = Interaction.options.getString("reason", false)

            await AddMemberToTicket(Interaction, SubcommandMember, SubcommandReason)
        }
        if(SubcommandName === "remove-member") {
            const SubcommandMember = Interaction.options.getUser("member", true)
            const SubcommandReason = Interaction.options.getString("reason", false)

            await RemoveMemberFromTicket(Interaction, SubcommandMember, SubcommandReason)
        }
    }
}