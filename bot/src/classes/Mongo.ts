import mongoose from "mongoose"
import { Config, Logger } from "../Index";

export default class Mongo {
    private MongoInfo: MongoInfo;
    private Mongoose: typeof mongoose;

    constructor() {
        this.MongoInfo = {
            IsConnected: false,
            ConnectedTo: null,
            ConnectedSince: null
        }
        this.Mongoose = mongoose;
    }

    async Connect() {
        this.Mongoose.connect(Config.MongoURL).then(() => {
            this.MongoInfo = {
                IsConnected: true,
                ConnectedTo: this.Mongoose.connection.host,
                ConnectedSince: Date.now()
            }

            Logger.Log(`MongoDB`, `MongoInfo aktualizováno!`, `info`, 35)
        }).catch((e) => {
            if(e) {
                this.MongoInfo = {
                    IsConnected: false,
                    ConnectedTo: null,
                    ConnectedSince: null
                }
            }
        })
    }

    async Destroy(): Promise<void> {
        return new Promise(async (resolve, reject) => {
            try {
                await this.Mongoose.connection.close(true)
                Logger.Log(`MongoDB`, `Uzavírám spojení!`, `info`, 35)

                this.MongoInfo = {
                    IsConnected: false,
                    ConnectedTo: null,
                    ConnectedSince: null
                }

                Logger.Log(`MongoDB`, `MongoInfo aktualizováno!`, `info`, 35)
                resolve()
            } catch(e) {
                if(e) {
                    reject()
                }
            }
        });
    }

    async GetMongoInfo(): Promise<MongoInfo> {
        return this.MongoInfo
    }
}

interface MongoInfo {
    IsConnected: boolean;
    ConnectedTo: any | null;
    ConnectedSince: number | null;
}