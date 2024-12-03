import crypto from "node:crypto"
import {DeviceSchema} from "../database/DeviceSchema";

export async function EncryptData(Data: string, SecretKey: string): Promise<{ iv: string, data: string }> {
    const IdentifiedDevice = await DeviceSchema.findOne({ "privateKey": SecretKey })

    if(IdentifiedDevice !== null && IdentifiedDevice.privateKey) {
        const IV = crypto.randomBytes(16)
        const Cipher = crypto.createCipheriv('aes-256-cbc', SecretKey, IV);
        let Encrypted = Cipher.update(Data, 'utf8', 'hex');
        Encrypted += Cipher.final('hex');
        return { iv: IV.toString('hex'), data: Encrypted };
    } else {
        const IV = crypto.randomBytes(16)
        return { data: Data, iv: IV.toString("hex") }
    }
}

export async function DecryptData(Data: string, SecretKey: string, IV: string): Promise<{ data: string }> {
    const IdentifiedDevice = await DeviceSchema.findOne({"privateKey": SecretKey})

    if (IdentifiedDevice !== null && IdentifiedDevice.privateKey) {
        const Decipher = crypto.createDecipheriv('aes-256-cbc', SecretKey, Buffer.from(IV, 'hex'));
        let Decrypted = Decipher.update(Data, 'hex', 'utf8');
        Decrypted += Decipher.final('utf8');
        return {data: Decrypted};
    } else {
        return {data: Data}
    }
}