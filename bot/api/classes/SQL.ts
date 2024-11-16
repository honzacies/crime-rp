import mysql, {RowDataPacket} from "mysql2/promise"
import {Config, Console} from "../../Index";

interface SQLCurrentStatus {
    CurrentStatus: string,
    IsConnected: boolean,
    NowConnectedTo: {
        Host: string,
        User: string,
        Password: string,
        Database: string,
        Port: number
    } | null,
}

export default class SQL {
    public Connection: mysql.Connection | null
    public MyCurrentStatus: SQLCurrentStatus
    public isOk: boolean

    constructor() {
        this.Connection = null;
        this.MyCurrentStatus = {
            CurrentStatus: "DISCONNECTED",
            IsConnected: false,
            NowConnectedTo: null
        }
        this.isOk = false
    }

    async connect() {
        try {
            this.Connection = await mysql.createConnection({
                host: Config.ClientInfo.SQL.Host,
                user: Config.ClientInfo.SQL.Username,
                password: Config.ClientInfo.SQL.Password,
                database: Config.ClientInfo.SQL.DatabaseName,
                port: Config.ClientInfo.SQL.Port
            })
            this.MyCurrentStatus = {
                CurrentStatus: "CONNECTED",
                IsConnected: true,
                NowConnectedTo: {
                    Host: Config.ClientInfo.SQL.Host,
                    User: Config.ClientInfo.SQL.Username,
                    Password: Config.ClientInfo.SQL.Password,
                    Database: Config.ClientInfo.SQL.DatabaseName,
                    Port: Config.ClientInfo.SQL.Port,
                }
            }
            this.isOk = true
            Console.logMessage(`SQL připojen!`)
        } catch(e) {
            if(e) {
                Console.logError(`Chyba při připojování k SQL: ${e}`)
                this.MyCurrentStatus = {
                    CurrentStatus: "ERROR",
                    IsConnected: false,
                    NowConnectedTo: null
                }
                this.isOk = false
            }
        }
    }

    async disconnect() {
        if(this.Connection) {
            await this.Connection.end()
            this.Connection = null
            this.MyCurrentStatus = {
                CurrentStatus: "DISCONNECTED",
                IsConnected: false,
                NowConnectedTo: null
            }
            this.isOk = false
        }
    }

    async query<T extends RowDataPacket[]>(SQL: string, Params?: any[]) {
        try {
            if(this.Connection && this.MyCurrentStatus.CurrentStatus == "CONNECTED") {
                const [rows] = await this.Connection.execute<T[]>(SQL, Params)
                console.log(rows)
                return rows
            } else {
                console.log("no connection")
            }
        } catch(e) {
            console.log(e)
        }
    }
}