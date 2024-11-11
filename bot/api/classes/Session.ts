import {ServerSessions} from "./Server";
import {randomBytes} from "node:crypto";
import {SessionSchema} from "../database/SessionSchema";

interface SessionProperties {
    OwnerId: string,
    DeviceInfo: {
        Browser: string,
        OS: string,
        DeviceType: string,
        IpAddress: string
    },
    SessionToken: string,
    Logins: { time: Date }[]
    FirstLoginTime: Date,
    LatestLoginTime: Date
}

export default class Session {
    public SessionInfo: SessionProperties;
    public SessionId: string;
    private TimeSinceLastAction: number;
    private readonly SessionTimeCheckInterval: NodeJS.Timeout

    constructor(SessionProperties: SessionProperties, WasTakenFromDB: boolean) {
        this.SessionInfo = SessionProperties;
        this.SessionId = randomBytes(8).toString("hex");
        this.TimeSinceLastAction = 0

        // pokud se nic za 300s nestane, tak ten session nam je proste k hovnu xd
        this.SessionTimeCheckInterval = setInterval(() => {
            if(this.TimeSinceLastAction == 300) {
                clearInterval(this.SessionTimeCheckInterval);
                this.CloseThisSession();
            } else {
                this.TimeSinceLastAction++
            }
        }, 1000)

        ServerSessions.set(this.SessionId, this)
    }

    async HandleSessionLogin(WasTakenFromDB?: boolean) {
        this.ResetCounter()

        if(WasTakenFromDB) {
            this.SessionInfo.LatestLoginTime = new Date()
            this.SessionInfo.Logins.push({ time: new Date() })
        }

        await this.UpdateSessionInDatabase();
    }

    async UpdateSessionInDatabase() {
        this.ResetCounter()

        const DoesSessionExistInDatabase = await SessionSchema.findOne({
            sessionToken: this.SessionInfo.SessionToken
        })

        if (DoesSessionExistInDatabase) {
            SessionSchema.findOneAndUpdate({
                sessionToken: this.SessionInfo.SessionToken
            }, {
                "$set": {
                    ownerId: this.SessionInfo.OwnerId,
                    sessionId: this.SessionId,
                    deviceInfo: {
                        browser: this.SessionInfo.DeviceInfo.Browser,
                        os: this.SessionInfo.DeviceInfo.OS,
                        deviceType: this.SessionInfo.DeviceInfo.DeviceType,
                        ipAddress: this.SessionInfo.DeviceInfo.IpAddress
                    },
                    sessionToken: this.SessionInfo.SessionToken,
                    logins: this.SessionInfo.Logins,
                    firstLoginTime: this.SessionInfo.FirstLoginTime,
                    latestLoginTime: this.SessionInfo.LatestLoginTime,
                }
            }, {upsert: true})
        } else {
            const NewSession = new SessionSchema({
                ownerId: this.SessionInfo.OwnerId,
                sessionId: this.SessionId,
                deviceInfo: {
                    browser: this.SessionInfo.DeviceInfo.Browser,
                    os: this.SessionInfo.DeviceInfo.OS,
                    deviceType: this.SessionInfo.DeviceInfo.DeviceType,
                    ipAddress: this.SessionInfo.DeviceInfo.IpAddress
                },
                sessionToken: this.SessionInfo.SessionToken,
                logins: this.SessionInfo.Logins,
                firstLoginTime: this.SessionInfo.FirstLoginTime,
                latestLoginTime: this.SessionInfo.LatestLoginTime,
            })

            await NewSession.save()
        }
    }

    // pokud si nekdo zazada o revoke sessionu, okamzite session smazeme ¯\_(ツ)_/¯
    ForceSessionRevoke() {
        this.CloseThisSession();
    }

    // smazem cely session z pameti
    CloseThisSession() {
        ServerSessions.delete(this.SessionId);
    }

    // resetujeme counter
    ResetCounter() {
        this.TimeSinceLastAction = 0;
    }
}