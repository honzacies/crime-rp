import { Console, Discord } from "../Index";

export default async function LoadGuildsInviteManager() {
    Discord.guilds.cache.forEach(async (Guild) => {
        Console.logDebug(`Načítám pozvánky ze serveru ${Guild.name} [${Guild.id}]`)
        const GuildInviteList = await Guild.invites.fetch({ cache: true })
        Discord.Invites.set(Guild.id, GuildInviteList)
    })
}