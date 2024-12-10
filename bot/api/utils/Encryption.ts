import crypto from "node:crypto"
import {DeviceSchema} from "../database/DeviceSchema";

export async function EncryptData(Data: string, Key: string): Promise<{ iv: string, data: string }> {
    const IV = crypto.randomBytes(16)
    const Cipher = crypto.createCipheriv('aes-256-cbc', Buffer.from(Key, "base64"), IV);
    let Encrypted = Cipher.update(Data, 'utf8', 'hex');
    Encrypted += Cipher.final('hex');
    return {iv: IV.toString('hex'), data: Encrypted};
}

export async function DecryptData(Data: string, Key: string, IV: string): Promise<{ data: string }> {
    const Decipher = crypto.createDecipheriv('aes-256-cbc', Buffer.from(Key, "base64"), Buffer.from(IV, 'hex'));
    let Decrypted = Decipher.update(Data, 'hex', 'utf8');
    Decrypted += Decipher.final('utf8');
    return {data: Decrypted};
}