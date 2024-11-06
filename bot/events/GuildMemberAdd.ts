import { EmbedBuilder, TextChannel, User, GuildMember } from "discord.js";
import { Console, Discord, Config } from "../Index";

export default () => {
    Console.logDebug("[Event] GuildMemberAdd event byl načten");

    Discord.on("guildMemberAdd", async (GuildMember: GuildMember) => {
        const WelcomeChannel = GuildMember.guild.channels.cache.get(Config.BetaConfig.GuildMemberAddWelcomeChannel) as TextChannel;

        if (!WelcomeChannel) {
            Console.logError("[GuildMemberAdd] Welcome channel not found");
            return;
        }

        const NewInvites = await GuildMember.guild.invites.fetch();

        const FoundInvites = NewInvites.map(Invite => ({
            uses: Invite.uses ? Invite.uses : 0,
            code: Invite.code,
            inviter: Invite.inviter
        }))

        const UsedInvite = FoundInvites.filter(Invite => {
            return Invite.uses > Number(NewInvites.get(Invite.code)?.uses || 0)
        })

        await SendWelcomeMessage(GuildMember, UsedInvite[0], WelcomeChannel);
    });
};

interface Invite {
    uses: number;
    code: string,
    inviter: User | null
}

async function SendWelcomeMessage(GuildMember: GuildMember, _UsedInvite: Invite | undefined, WelcomeChannel: TextChannel) {
    const WelcomeEmbed = new EmbedBuilder()
        .setTitle(`Hráč #${GuildMember.guild.memberCount}`)
        .setDescription([
            `Vítejte na serveru **Crime RolePlay**, ${GuildMember.user.username}!`,
            `Doporučujeme ti, aby sis přečetl pravidla.`,
        ].join("\n"))
        .setColor("#d4180b")
        .setFooter({ text: "Crime RolePlay", iconURL: GuildMember.guild.iconURL({ forceStatic: false }) || undefined })

    if (GuildMember.user.bannerURL({ forceStatic: false })) WelcomeEmbed.setImage(GuildMember.user.bannerURL({ forceStatic: false }) || null)
    if (GuildMember.user.displayAvatarURL({ forceStatic: false })) WelcomeEmbed.setThumbnail(GuildMember.user.displayAvatarURL({ forceStatic: false }) || null)

    await WelcomeChannel.send({embeds: [WelcomeEmbed], content: `<@${GuildMember.user.id}>`})
 }