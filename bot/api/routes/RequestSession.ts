import { UserSchema } from "../../database/UserSchemas";
import {Express, ExpressServer} from "../classes/Server";
import Session from "../classes/Session";
import {randomBytes} from "node:crypto";

const extractCookieValue = (cookieString: string, cookieName: string): string | null => {
    const cookies = cookieString.split('; ');
    for (const cookie of cookies) {
        const [name, value] = cookie.split('=');
        if (name === cookieName) {
            return value;
        }
    }
    return null;
};

const RequestSession = async () => {
    ExpressServer.post("/RequestSession", async (Request: Express.Request, Response: Express.Response) => {
        const RequestCookie = Request.headers.cookie

        // pokud neni request cookie
        if(!RequestCookie) {
            Response.status(400)
            return
        }

        // pokud neni UAT
        if(!extractCookieValue(RequestCookie, "UAT")) {
            Response.status(400)
            return
        }

        // hledame uzivatele podle UAT
        const UserData = await UserSchema.findOne({ "web.userAccessToken": extractCookieValue(RequestCookie, "UAT") })

        if(UserData) {
            const SessionToken = randomBytes(32).toString("hex")
            const NewSession = new Session({
                OwnerId: UserData.userId,
                DeviceInfo: {
                    Browser: Request.body.collectedData.browser,
                    OS: Request.body.collectedData.os,
                    DeviceType: Request.body.collectedData.deviceType,
                    IpAddress: Request.body.collectedData.ipAddress
                },
                SessionToken: SessionToken,
                Logins: [{
                    time: new Date()
                }],
                FirstLoginTime: new Date(),
                LatestLoginTime: new Date()
            }, false);
            NewSession.UpdateSessionInDatabase()
            Response.status(200).send({ sessionToken: NewSession.SessionInfo.SessionToken })
        } else {
            // uzivatel nebyl nalezen
            Response.status(401)
            return
        }
    })
}

export default RequestSession;