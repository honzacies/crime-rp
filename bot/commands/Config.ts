import { ChatInputCommandInteraction, EmbedBuilder, SlashCommandBuilder } from "discord.js"

export = {
    SlashCommandBuilder: new SlashCommandBuilder()
        .setName("config")
        .setDescription("Zobrazí konfiguraci bota.")
        .addSubcommand(Command => 
            Command
                .setName("antighostping")
                .setDescription(`Zobrazí config ghost pingu.`)
        ),
    Category: "General",
    Callback: async (Interaction: ChatInputCommandInteraction) => {
        if (!Interaction.memberPermissions?.has("Administrator")) {
            let ErrorEmbed = new EmbedBuilder()
                .setTitle(`Konfigurace`)
                .setDescription(`Tento příkaz je pouze pro uživatele s oprávněním "Administrátor". Prosím, zkus to znovu až tento permission mít budeš.`)
                .setColor("#d4180b")
                .setTimestamp()
                .setFooter({ text: "Crime RolePlay", iconURL: Interaction.guild?.iconURL({ forceStatic: false }) || undefined })
            await Interaction.reply({embeds: [ErrorEmbed], ephemeral: true})
            return
        }

        const CommandName = Interaction.options.getSubcommand()

        if(CommandName === "antighostping") {
            new EmbedBuilder()
                .setTitle(`Konfigurace - Anti GhostPing`)
                .setDescription([
                    `**Zapnuto \`(isEnabled)\`:**`,
                    `\`\`\``,
                    ``,
                    `\`\`\``
                ].join("\n"));
        }
    }
}