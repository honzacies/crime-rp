import { ChannelType, EmbedBuilder } from "discord.js";
import { DiscordClient } from "../../Index"

export default () => {
    DiscordClient.on("messageCreate", (Message) => {
        if (Message.author.bot) return;

        if (Message.channel.type === ChannelType.DM) {
            const Embed = new EmbedBuilder()

            Embed.setTitle(`V tomto kanálu nemůžu odpovídat.`)
            Embed.setColor("#ff0000")

            return Message.reply({ embeds: [Embed] })
        }

        if (Message.content === "ping") {
            Message.reply(`Pong!\n ${Message.channelId}, ${Message.guildId}, ${Message.author.id}, level 0, ${Message.createdTimestamp}`)
        }
    })
}