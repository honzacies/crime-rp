import axios from "axios";
import {EncryptData} from "@/app/utils/Encryption";

export async function VerifyCloudFlareTurnstile(Secret: string, Token: string) {
    // No change needed for this function, it already uses Axios.
    return await axios.post("https://challenges.cloudflare.com/turnstile/v0/siteverify?",
        { secret: Secret, token: Token },
        {
            headers: {'Content-Type': 'application/x-www-form-urlencoded'}
        })
}

export async function IntroduceMyself(DeviceId: string) {
    const Data = { d: DeviceId, e: btoa("IntroduceMyself") };

    return new Promise((Resolve, Reject) => {
        axios.post("/api/Server", Data).then((Response) => {
            Resolve(Response)
        }).catch((Error) => {
            if(Error.response) {
                Reject(Error.response)
            }
        })
    })
}

export async function RequestUserData(DeviceId: string, ClientSecretKey: string, UserAuthToken: string) {
    return new Promise(async (Resolve, Reject) => {
        const Encrypted = await EncryptData(`{ "e": "RequestUserData", "uat": "${UserAuthToken}" }`, ClientSecretKey)
        axios.post("/api/Server", {data: Encrypted.data, iv: Encrypted.iv}, { headers: { "Authorization": DeviceId }}).then((Response) => {
            Resolve(Response)
        }).catch((Error) => {
            if (Error.response) {
                Reject(Error.response)
            }
        })
    })
}

export async function RequestDiscordAuth(DeviceId: string, ClientSecretKey: string) {
    return new Promise(async (Resolve, Reject) => {
        const Encrypted = await EncryptData(`{ "e": "RequestDiscordAuth" }`, ClientSecretKey)
        axios.post("/api/Server", {data: Encrypted.data, iv: Encrypted.iv}, { headers: { "Authorization": DeviceId }}).then((Response) => {
            Resolve(Response)
        }).catch((Error) => {
            if (Error.response) {
                Reject(Error.response)
            }
        })
    })
}

export async function RequestMyProfile(DeviceId: string, ClientSecretKey: string, UserAuthToken: string) {
    return new Promise(async (Resolve, Reject) => {
        const Encrypted = await EncryptData(`{ "e": "RequestMyProfile", "uat": "${UserAuthToken}" }`, ClientSecretKey)
        axios.post("/api/Server", {data: Encrypted.data, iv: Encrypted.iv}, { headers: { "Authorization": DeviceId }}).then((Response) => {
            Resolve(Response)
        }).catch((Error) => {
            if (Error.response) {
                Reject(Error.response)
            }
        })
    })
}

export async function RequestSteamAuth(DeviceId: string, ClientSecretKey: string) {
    return new Promise(async (Resolve, Reject) => {
        const Encrypted = await EncryptData(`{ "e": "RequestSteamAuth" }`, ClientSecretKey)
        axios.post("/api/Server", {data: Encrypted.data, iv: Encrypted.iv}, { headers: { "Authorization": DeviceId }}).then((Response) => {
            Resolve(Response)
        }).catch((Error) => {
            if (Error.response) {
                Reject(Error.response)
            }
        })
    })
}