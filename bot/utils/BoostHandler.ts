import { EmbedBuilder, GuildMember, PartialGuildMember, TextChannel } from "discord.js";

export default async function BoostHandler(OldMember: GuildMember | PartialGuildMember, NewMember: GuildMember, BoostChannel: TextChannel) {
    const OldBoostStatus = OldMember.premiumSince
    const NewBoostStatus = NewMember.premiumSince

    // Pokud NewBoostStatus existuje, mame boost
    if (!OldBoostStatus && NewBoostStatus) {
        let BoostAddedEmbed = new EmbedBuilder()
            .setTitle("Nový Boost")
            .setDescription([
                `Děkujeme za tvůj boost, **${NewMember.nickname ? NewMember.nickname : NewMember.user.displayName}**`,
                `Právě teď máme **${NewMember.guild.premiumSubscriptionCount}** boostů! 🚀`
            ].join("\n"))
            .setColor('#ff73fa')
            .setTimestamp()
            .setFooter({ text: 'Crime RolePlay', iconURL: `${NewMember.guild.iconURL({ forceStatic: false })}` });

        if(BoostChannel) {
            await BoostChannel.send({embeds: [BoostAddedEmbed], content: `<@${NewMember.id}>`})
        }
    }

    // Pokud NewBoostStatus neexistuje, nemame boost
    if (OldBoostStatus && !NewBoostStatus) {
        let BoostRemovedEmbed = new EmbedBuilder()
            .setTitle("Odebraný Boost")
            .setDescription(`**${NewMember.nickname ? NewMember.nickname : NewMember.user.displayName}** odebral boost!`)
            .setColor('#ff73fa')
            .setTimestamp()
            .setFooter({ text: 'Crime RolePlay', iconURL: `${NewMember.guild.iconURL({ forceStatic: false })}` });

        if(BoostChannel) {
            //BoostChannel.send({ embeds: [BoostRemovedEmbed], content: `<@${NewMember.id}>` })
        }
    }
}