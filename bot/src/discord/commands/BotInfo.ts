"use strict";
import { SlashCommandBuilder, CommandInteraction, EmbedBuilder } from "discord.js";
import ms from "ms";
import PackageJSON from "../../../package.json";

module.exports = {
    SlashCommandBuilder: new SlashCommandBuilder()
        .setName("bot-info")
        .setDescription("Zobrazí informace o botovi."),
    Category: "General",
    Callback: async (Interaction: CommandInteraction) => {
        const FirstMessage = await Interaction.reply({ content: "Počítám ping...", ephemeral: true });
        let BotInfoEmbed = new EmbedBuilder()
            .setTitle(`Bot Info`)
            .setDescription([
                `**Ping:** \`${FirstMessage.createdTimestamp - Interaction.createdTimestamp} ms\``,
                `**Uptime:** \`${ms(Interaction.client.uptime || 0, { long: false })}\``,
                `**Verze:** \`${PackageJSON.version}\``,
                `**Autor:** \`${PackageJSON.author}\``,
                `\u200b`,
                `\`Discord.js${PackageJSON.dependencies["discord.js"]}\``
            ].join("\n"))
            .setColor("#d4180b")
            .setTimestamp()
            .setFooter({ text: "Crime RolePlay", iconURL: Interaction.guild?.iconURL({ forceStatic: false }) || undefined });
        Interaction.editReply({ content: null, embeds: [BotInfoEmbed] }).then(() => {
            //Console.logDebug(`[BotInfo -> Callback] Úspěšně jsem odpověděl do ${Interaction.channelId} (${Interaction.guildId})`);
        }).catch((e) => {
            //Console.logDebug(`[BotInfo -> Callback] Chyba při odesílání embedu: ${e}`);
        });
    }
};
