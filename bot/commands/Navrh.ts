import { ChatInputCommandInteraction, SlashCommandBuilder } from "discord.js"
import { ShowNavrhModal } from "../utils/NavrhManager"
export = {
    SlashCommandBuilder: new SlashCommandBuilder()
        .setName("navrh")
        .setDescription("Máš skvělý nápad a chceš nám pomoct rozvíjet náš projekt? Napiš nám návrh tímto příkazem."),
    Category: "General",
    Callback: async (Interaction: ChatInputCommandInteraction) => {
        await ShowNavrhModal(Interaction)
    }
}