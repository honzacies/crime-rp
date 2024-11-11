import { UserSchema } from "../../database/UserSchemas";
import { Express, ExpressServer } from "../classes/Server";
import {SessionSchema} from "../database/SessionSchema";
import {ConfigSchema} from "../../database/ConfigSchema";

const RequestConfigurations = async () => {
    ExpressServer.post("/RequestConfigurations", async (Request: Express.Request, Response: Express.Response) => {
        if(!Request.body.sId) {
            Response.status(401)
            return
        }

        const SessionData = await SessionSchema.findOne({ "sessionToken": Request.body.sId })

        if(SessionData) {
            const UserData = await UserSchema.findOne({ userId: SessionData.ownerId })
            if(UserData) {
                if(!UserData?.web?.permissions?.viewClientConfiguration || !UserData?.web?.permissions?.grantAllPermissions) {
                    Response.status(403)
                    return
                }

                const ClientConfig = await ConfigSchema.findOne();

                Response.status(200).send({
                    ClientConfig: ClientConfig
                })
            } else {

            }
        } else {
            Response.status(404)
            return
        }
    })
}

export default RequestConfigurations;