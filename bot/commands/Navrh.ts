import { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js"
import { ShowNavrhModal } from "../utils/NavrhManager"
export = {
    SlashCommandBuilder: new SlashCommandBuilder()
        .setName("navrh")
        .setDescription("Máš skvělý nápad a chceš nám pomoct rozvíjet náš projekt? Napiš nám návrh tímto příkazem."),
    Category: "General",
    Callback: async (Interaction: ChatInputCommandInteraction) => {
        await Interaction.reply("Tato funkce je dočasně nedostupná, ale neboj, brzy bude zpět! - <@900801159424512020>")
        return

        //await ShowNavrhModal(Interaction)
    }
}