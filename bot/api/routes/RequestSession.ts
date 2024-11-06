import { UserSchema } from "../../database/UserSchemas";
import {Express, ExpressServer} from "../classes/Server";
import Session from "../classes/Session";
import {randomBytes} from "node:crypto";

const RequestSession = async () => {
    ExpressServer.post("/RequestSession", async (Request: Express.Request, Response: Express.Response) => {
        if(!Request.body.token) {
            Response.status(401)
            return
        }

        const UserData = await UserSchema.findOne({ "web.userAccessToken": Request.body.token })
        if(UserData) {
            const SessionToken = randomBytes(32).toString("hex")
            new Session({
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
            Response.send({ sessionToken: SessionToken })
        } else {
            Response.status(401)
            return
        }
    })
}

export default RequestSession;