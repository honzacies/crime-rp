import express from "express"
import crypto from "node:crypto"
import { Server as HttpServer } from "node:http"
import bodyParser from "body-parser";
import cors from "cors"

import { Config, Logger } from "../Index";
import ValidateCaptcha from "../api/v1/ValidateCaptcha";
import ValidateDiscordAuth from "../api/v1/ValidateDiscordAuth";
import SendAPIHello from "../api/v1/SendAPIHello";
import RequestMyAccount from "../api/v1/RequestMyAccount";
import RequestUserInfoDashboard from "../api/v1/RequestUserInfoDashboard";
import Dashboard from "../api/v1/rpc/Dashboard";

class Server {
  private ServerInfo: ServerInfo;
  public App: express.Application;
  public ServerInstance: HttpServer | undefined;

  public Request: Express.Request;
  public Response: Express.Response;

  constructor() {
    this.App = express();
    this.ServerInfo = {
      ServerId: crypto.randomBytes(8).toString("hex"),
      APIVersion: "1.0.0-vldf8-beta",
      StartedAt: Date.now()
    };
    this.Request = express.request
    this.Response = express.response

    this.App.use(bodyParser.json())
    this.App.use(cors({
      origin: 'http://localhost:3000',
      credentials: true,
    }));
  }

  public async Start(): Promise<void> {
    return new Promise((resolve, reject) => {
      this.ServerInstance = this.App.listen(Config.ListenOnPort, () => {
        Logger.Log(`Server`, `Server běží na \x1b[38;5;202mhttp://localhost:${Config.ListenOnPort}\x1b[38;5;208m!`, `info`, 208)
        resolve();
      });

      this.ServerInstance.on('error', (err: any) => reject(err));
    });
  }

  public async Destroy(): Promise<void> {
    return new Promise((resolve, reject) => {
      if (this.ServerInstance) {
        this.ServerInstance.close((err?: Error) => {
          if (err) {
            reject(err);
          } else {
            console.log('Server vypnut.');
            this.ServerInstance = undefined;
            resolve();
          }
        });
      } else {
        resolve();
      }
    });
  }

  public async LoadAllRoutes(): Promise<void> {
    return new Promise((resolve, reject) => {
      try {
        RequestMyAccount()
        RequestUserInfoDashboard()
        SendAPIHello()
        ValidateCaptcha()
        ValidateDiscordAuth()
        Dashboard()
        resolve();
      } catch (e) {
        if (e) {
          console.log(e)
          reject()
        }
      }
    });
  }
  
  public GetServerInfo(): ServerInfo {
    return this.ServerInfo;
  }
}

// Definice ServerInfo
interface ServerInfo {
  ServerId: string;
  APIVersion: string;
  StartedAt: number;
}

export default Server;
