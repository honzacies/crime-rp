import {IdentifyDeviceId} from "../utils/ClientCredentialsManager";
import {Express} from "../classes/Server";
import {EncryptData} from "../utils/Encryption";
import {UserSchema} from "../../database/UserSchemas";
import {Discord, SQL} from "../../Index";
import {ConfigSchema} from "../../database/ConfigSchema";
import {TicketSchema} from "../../database/TicketSchema";
import {RowDataPacket} from "mysql2/promise";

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

interface RequestMyProfileBody {
    e: string;
    uat: string;
}

const RequestMyProfile = async (Parsed: RequestMyProfileBody, Request: Express.Request, Response: Express.Response) => {
    const DeviceId = Request.headers.authorization;

    // Validate device ID format
    if (!DeviceId || !Parsed.e || !Parsed.uat) {
        return Response.status(400).send({
            error: {
                meaning: "400 Bad Request",
                text: "Tvůj klient odeslal nesprávný požadavek."
            }
        })
    }

    // Decode device ID and split into UUID and device info (omitted in this case)
    const UUID = DeviceId.split(":")[0];

    // Identify device and generate auth URL
    const DeviceInfo = await IdentifyDeviceId(UUID);

    if (DeviceInfo.deviceIdentified && DeviceInfo.privateKey) {
        const UserData = await UserSchema.findOne({"web.userAccessToken": Parsed.uat})

        const ClientConfig = await ConfigSchema.findOne();
        const LevelingConfig = ClientConfig?.Leveling
        const StaffRoles = ClientConfig?.Roles?.staffRoles || []

        const UserLevel = UserData?.leveling?.level || 0
        const UserTickets = await TicketSchema.find({authorId: UserData?.userId})

        if (UserData) {
            const GuildMember = Discord.guilds.cache.get(UserData.guildId)?.members.cache.get(UserData.userId)

            if (!GuildMember) {
                const Encrypted = await EncryptData(JSON.stringify({
                    isDiscordGuildJoined: false,
                    userInfo: {
                        empty: true
                    },
                    action: "RequestGuildJoin"
                }), DeviceInfo.privateKey)
                Response.status(200).send({iv: Encrypted.iv, data: Encrypted.data});
                return
            } else {
                const Data: any = {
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
                        isOnGuild: true,
                        leveling: {
                            currentXp: UserLevel || 0,
                            requiredXp: UserLevel > 10 ? UserLevel * Number(LevelingConfig?.xpDrops?.requiredXpLargeAmount || 100) : Number(UserLevel || 1) * Number(LevelingConfig?.xpDrops?.requiredXpSmallAmount || 50),
                            level: UserData.leveling?.level || 0
                        },
                        isUserWhitelisted: GuildMember?.roles.cache.has(ClientConfig?.Roles?.whitelistedRoleId || "") || false,
                        isUserPartOfStaff: false,
                        joinedAt: GuildMember?.joinedAt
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

                const Characters = await SQL.query<RowDataPacket[]>('SELECT * FROM users WHERE discord = ?', [UserData.userId])
                if (Array.isArray(Characters) && Characters.length > 0) {
                    const UserCharacterList = Characters as unknown as Character[]
                    Data.characters = UserCharacterList.map((CharacterInfo: Character) => ({
                        createdAt: CharacterInfo.created_at,
                        lastSeen: CharacterInfo.last_seen,
                        isDead: CharacterInfo.is_dead,
                        characterId: CharacterInfo.id,
                        fullName: `${CharacterInfo.firstname} ${CharacterInfo.lastname}`,
                        birthDate: CharacterInfo.dateofbirth,
                        sex: CharacterInfo.sex
                    }))
                }

                const Encrypted = await EncryptData(JSON.stringify(Data), DeviceInfo.privateKey)
                Response.status(200).send({iv: Encrypted.iv, data: Encrypted.data});
            }
        } else {
            return Response.status(401).send({
                error: {
                    meaning: "401 Unauthorized",
                    text: "Tvůj klient se nedokázal ověřit."
                }
            })
        }
    } else {
        return Response.status(400).send({
            error: {
                meaning: "400 Bad Request",
                text: "Tvůj klient odeslal nesprávný požadavek."
            }
        })
    }
};

export default RequestMyProfile;