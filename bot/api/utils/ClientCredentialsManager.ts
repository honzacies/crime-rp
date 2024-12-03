import {DeviceSchema} from "../database/DeviceSchema";

export async function IdentifyClientSecretKey(Base64ClientSecretKey: string) {
    const Key = atob(Base64ClientSecretKey)

    const Device = await DeviceSchema.findOne({ "privateKey" : Key })

    if(Device) {
        return {
            deviceIdentified: true,
            userAgent: Device.userAgent,
            width: Device.width,
            height: Device.height,
            ownedBy: Device.ownedBy,
            loggedIn: Device.loggedIn,
            lastView: Device.lastView,
            privateKey: Device.privateKey,
            deviceId: Device.deviceId
        }
    } else {
        return {
            deviceIdentified: false
        }
    }
}

export async function IdentifyDeviceId(DeviceId: string) {
    const Id = DeviceId

    const Device = await DeviceSchema.findOne({ "deviceId" : Id })

    if(Device) {
        return {
            deviceIdentified: true,
            userAgent: Device.userAgent,
            width: Device.width,
            height: Device.height,
            ownedBy: Device.ownedBy,
            loggedIn: Device.loggedIn,
            lastView: Device.lastView,
            privateKey: Device.privateKey,
            deviceId: Device.deviceId
        }
    } else {
        return {
            deviceIdentified: false
        }
    }
}

export async function AssignDeviceToUser(SecretKey: string, TargetDeviceId: string) {

}