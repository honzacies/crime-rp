
import {Express, ExpressServer, ServerSessions} from "../classes/Server";
import {SessionSchema} from "../database/SessionSchema";
import {UserSchema} from "../../database/UserSchemas";
import Session from "../classes/Session";

const ValidateSession = async () => {
    ExpressServer.post("/ValidateSession", async (Request: Express.Request, Response: Express.Response): Promise<void> => {
        if(!Request.body.token) {
            Response.status(401).send()
            return
        }

        // zkontrolujeme jestli mame vubec platneho uzivatele pro jistotu
        const UserData = await UserSchema.findOne({ "web.userAccessToken": Request.body.token })
        if(!UserData) {
            Response.status(401).send()
            return
        }

        // pokud najdeme session v db, tak tento session nacteme do pameti
        const SessionData = await SessionSchema.findOne({ "sessionToken" : Request.body.sessionId })
        if(SessionData) {
            const ExistingSession = ServerSessions.get(SessionData.sessionId || "")

            // pokud mame session v db, ale nemame ho v pameti, vytvorime si ho
            if(!ExistingSession) {
                const NewSession = new Session({
                    OwnerId: UserData.userId,
                    DeviceInfo: {
                        Browser: SessionData.deviceInfo?.browser || "",
                        OS: SessionData.deviceInfo?.os || "",
                        DeviceType: SessionData.deviceInfo?.deviceType || "",
                        IpAddress: SessionData.deviceInfo?.ipAddress || ""
                    },
                    SessionToken: Request.body.sessionToken,
                    Logins: [{
                        time: new Date()
                    }],
                    FirstLoginTime: new Date(),
                    LatestLoginTime: new Date()
                }, false);
                NewSession.HandleSessionLogin(true)
                Response.status(200).send()
                return
            } else {
                // pokud mame session v pameti, pouze zpracujeme novy login
                ExistingSession.HandleSessionLogin(false)
                Response.status(200).send()
                return
            }
        } else {
            Response.status(401).send({ response: "ok error" })
            return
        }
    })
}

export default ValidateSession;