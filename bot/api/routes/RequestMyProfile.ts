import {UserSchema} from "../../database/UserSchemas";
import {Discord, SQL} from "../../Index";
import {Express, ExpressServer} from "../classes/Server";
import {RowDataPacket} from "mysql2/promise";
import {ConfigSchema} from "../../database/ConfigSchema";
import {TicketSchema} from "../../database/TicketSchema";
import {EncryptData} from "../utils/Encryption";

interface Character {
    identifier: string,
    accounts: string,
    group: string,
    inventory: string,
    job: string,
    job_grade: number,
    loadout: string,
    metadata: string,
    position: string,
    firstname: string,
    lastname: string,
    dateofbirth: string,
    sex: string,
    height: number,
    skin: string,
    status: string,
    is_dead: number,
    id: number,
    disabled: number,
    last_property: any,
    created_at: Date,
    last_seen: Date,
    phone_number: any,
    discord: string,
    statistics: string,
    electrocourses: number,
    garage_limit: number,
}

interface JSONInterface {
    discord: {
        avatar: string | undefined,
        displayName: string | undefined,
        username: string | undefined,
        displayHexColor: string,
        userStatus: {
            status: any,
            activities: any,
        },
        guildMemberRoles: { color: string, name: string }[] | undefined,
        authorizedAt: Date | undefined,
        isOnGuild: boolean,
        leveling: {
            currentXp: number,
            requiredXp: number,
            level: number
        },
        isUserWhitelisted: boolean,
        isUserPartOfStaff: boolean,
    },
    isSteamLinked: boolean,
    steam: {
        authorized: NativeDate | null | undefined,
        steamId: string | null | undefined,
        username: string | null | undefined,
        profileUrl: string | null | undefined,
        avatar: string | null | undefined,
        location: string | null | undefined
    },
    zadosti: {
        list: []
    },
    tickets: any[],
    characters: CharacterShort[] | undefined
}

interface CharacterShort {
    createdAt: Date,
    lastSeen: Date,
    isDead: number,
    characterId: number,
    fullName: string,
    birthDate: string,
    sex: string
}

const RequestUserData = async () => {
    ExpressServer.post("/RequestMyProfile", async (Request: Express.Request, Response: Express.Response) => {
        if (!Request.body.token) {
            Response.status(401).send({ redirect: "/", logged: false })
            return
        }

        const ClientConfig = await ConfigSchema.findOne();
        const LevelingConfig = ClientConfig?.Leveling
        const StaffRoles = ClientConfig?.Roles?.staffRoles || []

        const UserData = await UserSchema.findOne({"web.userAccessToken": Request.body.token})
        const UserLevel = UserData?.leveling?.level || 0
        const UserTickets = await TicketSchema.find({ authorId: UserData?.userId })

        if (UserData) {
            const GuildMember = Discord.guilds.cache.get(UserData.guildId)?.members.cache.get(UserData.userId)

            const JSON: JSONInterface = {
                discord: {
                    avatar: GuildMember?.displayAvatarURL({forceStatic: false, size: 128}),
                    displayName: GuildMember?.displayName,
                    username: GuildMember?.user.username,
                    displayHexColor: GuildMember?.user.hexAccentColor || "#0d0d0d",
                    userStatus: {
                        status: GuildMember?.presence?.status,
                        activities: GuildMember?.presence?.activities
                    },
                    guildMemberRoles: GuildMember?.roles.cache.map((Role) => ({
                        color: Role.hexColor,
                        name: Role.name
                    })),
                    authorizedAt: UserData.web?.usedInvite?.usedAt || undefined,
                    isOnGuild: GuildMember !== undefined,
                    leveling: {
                        currentXp: UserLevel || 0,
                        requiredXp: UserLevel > 10 ? UserLevel * Number(LevelingConfig?.xpDrops?.requiredXpLargeAmount || 100) : Number(UserLevel || 1) * Number(LevelingConfig?.xpDrops?.requiredXpSmallAmount || 50),
                        level: UserData.leveling?.level || 0
                    },
                    isUserWhitelisted: GuildMember?.roles.cache.has(ClientConfig?.Roles?.whitelistedRoleId || "") || false,
                    isUserPartOfStaff: false
                },
                isSteamLinked: !!UserData.web?.steamUserData?.authorizedAt,
                steam: {
                    authorized: UserData.web?.steamUserData?.authorizedAt,
                    steamId: UserData.web?.steamUserData?.steamId,
                    username: UserData.web?.steamUserData?.username,
                    profileUrl: UserData.web?.steamUserData?.profileUrl,
                    avatar: UserData.web?.steamUserData?.avatar,
                    location: UserData.web?.steamUserData?.location
                },
                zadosti: {
                    list: []
                },
                tickets: UserTickets.map(ticket => ticket),
                characters: undefined
            }

            // sbirame postavy podle UserData.userId
            const Characters = await SQL.query<RowDataPacket[]>('SELECT * FROM users WHERE discord = ?', [UserData.userId])
            if (Array.isArray(Characters) && Characters.length > 0) {
                const UserCharacterList = Characters as unknown as Character[]
                const CharacterMap = UserCharacterList.map((CharacterInfo: Character) => ({
                    createdAt: CharacterInfo.created_at,
                    lastSeen: CharacterInfo.last_seen,
                    isDead: CharacterInfo.is_dead,
                    characterId: CharacterInfo.id,
                    fullName: `${CharacterInfo.firstname} ${CharacterInfo.lastname}`,
                    birthDate: CharacterInfo.dateofbirth,
                    sex: CharacterInfo.sex
                }))

                JSON.characters = CharacterMap
            }

            Response.send(JSON)
        } else {
            Response.status(401).send()
            return
        }
    })
}

export default RequestUserData;