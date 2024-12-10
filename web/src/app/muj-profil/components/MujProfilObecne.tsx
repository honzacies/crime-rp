"use client";
import React from "react";
import {createRoot} from "react-dom/client"
import styles from "./MujProfilObecne.module.css";

import {Inter} from "next/font/google";
import {Avatar} from "@mui/material";
import "@material/web/list/list.js";
import "@material/web/list/list-item.js";
import "@material/web/icon/icon.js";
import "@material/web/button/filled-button.js";
import "@material/web/button/filled-tonal-button.js";
import "@material/web/button/text-button.js";
import {InterFont} from "@/app/utils/InterFont";
import {RequestSteamAuth} from "@/app/utils/API";
import {VypadekErrorNotification} from "@/app/components/ErrorNotification";
import {DecryptData} from "@/app/utils/Encryption";

const inter = Inter({
    subsets: ["latin"],
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

interface TicketArray {
    authorId: string;
    channelId: string;
    ticketId: string;
    ticketMembers: string[];
    createdAt: string;
    priority: string;
    isClosed: boolean;
    isDeleted: boolean;
    isOpened: boolean;
    category: string;
    response: string
}

interface MujProfilState {
    info: {
        isLoaded: boolean;
        discord: {
            avatar: string;
            displayName: string;
            username: string;
            displayHexColor: string;
            userStatus: {
                status: string;
                activities: {
                    applicationId: string | null;
                    assets: {
                        largeImage: string | null;
                        largeText: string | null;
                        smallImage: string | null;
                        smallText: string | null;
                    };
                    buttons: [];
                    createdTimestamp: number;
                    details: string | null;
                    emoji: null;
                    flags: number;
                    name: string;
                    party: { id: string };
                    state: string;
                    timestamps: {
                        start: Date;
                        end: Date;
                    };
                    type: number;
                    url: string | null;
                }[];
            };
            isOnGuild: boolean;
            guildMemberRoles: { color: string; id: string; name: string }[];
            authorizedAt: string;
            leveling: {
                currentXp: number,
                requiredXp: number,
                level: number;
            },
            isUserWhitelisted: boolean,
            isUserPartOfStaff: boolean
        };
        isSteamLinked: boolean;
        steam: {
            authorized: Date | undefined;
            steamId: string;
            username: string;
            profileUrl: string;
            avatar: string;
            location: string;
        };
        zadosti: {
            list: []
        };
        tickets: []
    };
    steam: {
        isLoaded: boolean;
        authUrl: string;
    }
}

const colors = {
    dnd: "#f23f43",
    idle: "#f0b232",
    online: "#23a55a",
    offline: "#80848e",
};

const activityTypes: any = {
    0: "Hraje",
    1: "Streamuje",
    2: "Poslouchá",
    3: "Sleduje",
    4: "",
    5: "Soutěží v",
};

export default class MujProfilObecne extends React.Component<any, any> {
    public state: MujProfilState;

    constructor(props: any) {
        super(props);

        console.log(props)

        // @ts-ignore
        this.state = {
            info: this.props.info,
            steam: {
                isLoaded: false,
                authUrl: "",
            }
        }
    }

    componentDidMount() {
        if (!this.state.info.isSteamLinked && this.props.sk !== "") {
            RequestSteamAuth(localStorage.getItem("device_id") || "", this.props.sk).then(async (Response: any) => {
                const Decrypted = await DecryptData(Response.data.data, this.props.sk, Response.data.iv)
                const Parsed = JSON.parse(Decrypted.data)

                this.setState((OldState: any) => ({
                    info: OldState.info,
                    steam: {
                        isLoaded: true,
                        authUrl: Parsed.url
                    }
                }))
            }).catch((e) => {
                if (e) {
                    // @ts-ignore
                    const root = createRoot(document.querySelector("#app-notifications") as Container)
                    console.log(e)
                    root.render(<div style={{position: "relative", width: "100%", height: "100%"}}>
                        <VypadekErrorNotification/>
                    </div>)
                }
            })
        }
    }

    render() {
        // @ts-ignore
        return (
            <div className={styles.mujProfilComponent}>
                <div style={{position: "relative", width: "100%"}}>
                    <div style={{
                        width: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        gap: "20px"
                    }}>
                        <Avatar src={this.state.info.discord.avatar}
                                style={{width: "100px", height: "100px"}}/>
                        <h1 style={{paddingBottom: "30px"}}>Vítej, {this.state.info.discord.displayName}</h1>
                    </div>
                    <div
                        style={{
                            borderRadius: "16px",
                            marginTop: "10px",
                            display: "flex",
                            justifyContent: "center",
                            flexDirection: "row",
                            gap: "10px",
                            alignItems: "center"
                        }}
                    >
                        <div style={{
                            padding: "16px",
                            border: "1px solid #ad8882",
                            background: "#2d1b18",
                            borderRadius: "16px",
                            width: "400px",
                            height: "300px"
                        }}>
                            <h1 style={{fontSize: "28px", color: "#fcdbd6"}}>Discord</h1>
                            <div style={{
                                position: "relative",
                                height: "calc(100% - 35px)",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center"
                            }}>
                                {this.state.info.discord.isOnGuild ? (
                                    <div style={{
                                        position: "relative",
                                        height: "calc(100% - 35px)",
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        justifyContent: "center"
                                    }}>
                                        {/*@ts-ignore*/}
                                        <md-icon
                                            style={{
                                                fontSize: "80px",
                                                width: "80px",
                                                height: "80px",
                                                color: "#fcdbd6"
                                            }}
                                            className="rounded">done_outline
                                            {/*@ts-ignore*/}
                                        </md-icon>
                                        <div>
                                            <p style={{color: "#fcdbd6"}}>Jsi na našem Discord serveru. Máš přístup
                                                ke
                                                všem funkcím a všechno je v pořádku.</p>
                                        </div>
                                    </div>
                                ) : (
                                    <div style={{
                                        position: "relative",
                                        height: "calc(100% - 35px)",
                                        display: "flex",
                                        flexDirection: "column",
                                        alignItems: "center",
                                        justifyContent: "center"
                                    }}>
                                        {/*@ts-ignore*/}
                                        <md-icon
                                            style={{
                                                fontSize: "80px",
                                                width: "80px",
                                                height: "80px",
                                                color: "#fcdbd6"
                                            }}
                                            className="rounded">exclamation
                                            {/*@ts-ignore*/}
                                        </md-icon>
                                        <div>
                                            <p style={{color: "#fcdbd6"}}>Nejsi na našem Discord serveru! Ztrácíš
                                                tím
                                                přístup k mnoho funkcím.
                                                Připoj
                                                se ještě dnes.</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                        </div>
                        <div style={{
                            padding: "16px",
                            border: "1px solid #ad8882",
                            background: "#2d1b18",
                            borderRadius: "16px",
                            width: "400px",
                            height: "300px"
                        }}>
                            <h1 style={{fontSize: "28px", color: "#fcdbd6"}}>Steam</h1>
                            {this.state.info.isSteamLinked ? (
                                <div style={{
                                    position: "relative",
                                    height: "calc(100% - 70px)",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center"
                                }}>
                                    {/*@ts-ignore*/}
                                    <md-icon
                                        style={{fontSize: "80px", width: "80px", height: "80px", color: "#fcdbd6"}}
                                        className="rounded">done_outline
                                        {/*@ts-ignore*/}
                                    </md-icon>
                                    <div>
                                        <p style={{color: "#fcdbd6"}}>Tvůj Steam účet byl propojen s tvým profilem,
                                            vše
                                            je v pořádku.</p>
                                    </div>
                                </div>
                            ) : (
                                <div style={{
                                    position: "relative",
                                    height: "calc(100% - 70px)",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center"
                                }}>
                                    {/*@ts-ignore*/}
                                    <md-icon
                                        style={{fontSize: "80px", width: "80px", height: "80px", color: "#fcdbd6"}}
                                        className="rounded">exclamation
                                        {/*@ts-ignore*/}
                                    </md-icon>
                                    <div>
                                        <p style={{color: "#fcdbd6"}}>Tvůj Steam účet není propojen s tvým profilem,
                                            propoj si ho ještě dnes!</p>
                                    </div>
                                </div>
                            )}
                            <div style={{
                                height: "35px",
                                width: "100%",
                                position: "relative",
                                display: "flex",
                                justifyContent: "flex-end",
                                alignItems: "center",
                                flexWrap: "nowrap"
                            }}>
                                {/*@ts-ignore*/}
                                <md-filled-button
                                    style={{padding: "10px 15px", fontFamily: InterFont.style.fontFamily}}
                                    href={this.state.steam.authUrl}
                                    trailing-icon={true}>
                                    {/* @ts-ignore */}
                                    <md-icon slot="icon">open_in_new</md-icon>
                                    Propojit
                                    {/* @ts-ignore */}
                                </md-filled-button>
                            </div>
                        </div>
                        <div style={{
                            padding: "16px",
                            border: "1px solid #ad8882",
                            background: "#2d1b18",
                            borderRadius: "16px",
                            width: "400px",
                            height: "300px"
                        }}>
                            {!this.state.info.discord.isUserWhitelisted ? ( <h1 style={{fontSize: "28px", color: "#fcdbd6"}}>Nezapomeň!</h1> ) : ( <h1 style={{fontSize: "28px", color: "#fcdbd6"}}>Postavy</h1> )}
                            {!this.state.info.discord.isUserWhitelisted ? (
                                <div style={{
                                    position: "relative",
                                    height: "calc(100% - 35px)",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center"
                                }}>
                                    {/*@ts-ignore*/}
                                    <md-icon
                                        style={{fontSize: "80px", width: "80px", height: "80px", color: "#fcdbd6"}}
                                        className="rounded">data_alert
                                        {/*@ts-ignore*/}
                                    </md-icon>
                                    <div>
                                        <p style={{color: "#fcdbd6"}}>Pořád ještě <strong>nemáš whitelist!</strong> Ale neboj, kdykoliv si můžeš vytvořit žádost!</p>
                                    </div>
                                </div>
                            ) : (
                                <div style={{
                                    position: "relative",
                                    height: "calc(100% - 35px)",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center"
                                }}>
                                    {/*@ts-ignore*/}
                                    <md-icon
                                        style={{fontSize: "80px", width: "80px", height: "80px", color: "#fcdbd6"}}
                                        className="rounded">exclamation
                                        {/*@ts-ignore*/}
                                    </md-icon>
                                    <div>
                                        <p style={{color: "#fcdbd6"}}>Zatím nemáš ještě žádné postavy. Ale neboj, to
                                            se
                                            brzy změní.</p>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                    <div
                        style={{
                            borderRadius: "16px",
                            marginTop: "10px",
                            display: "flex",
                            justifyContent: "center",
                            flexDirection: "row",
                            gap: "10px",
                            alignItems: "center"
                        }}
                    >
                        <div style={{
                            padding: "16px",
                            border: "1px solid #ad8882",
                            background: "#2d1b18",
                            borderRadius: "16px",
                            width: "400px",
                            height: "300px"
                        }}>
                            <h1 style={{fontSize: "28px", color: "#fcdbd6"}}>Hledáš něco jiného?</h1>
                            {/* @ts-ignore */}
                            <md-list style={{background: "transparent"}}>
                                <ul style={{color: "#ffb4a8", padding: "5px 10px"}}>
                                    {/* @ts-ignore */}
                                    <li style={{paddingLeft: "5px"}}><a style={{textDecoration: "none"}}
                                                                        onMouseEnter={(e) => e.currentTarget.style.textDecoration = "underline"}
                                                                        onMouseLeave={(e) => e.currentTarget.style.textDecoration = "none"}
                                                                        href="/">Nastavení Discordu</a></li>
                                    <li style={{paddingLeft: "5px"}}><a style={{textDecoration: "none"}}
                                                                        onMouseEnter={(e) => e.currentTarget.style.textDecoration = "underline"}
                                                                        onMouseLeave={(e) => e.currentTarget.style.textDecoration = "none"}
                                                                        href="/">Nastavení Steamu</a>
                                    </li>
                                    <li style={{paddingLeft: "5px"}}><a style={{textDecoration: "none"}}
                                                                        onMouseEnter={(e) => e.currentTarget.style.textDecoration = "underline"}
                                                                        onMouseLeave={(e) => e.currentTarget.style.textDecoration = "none"}
                                                                        href="/">Postavy</a>
                                    </li>
                                </ul>
                                {/* @ts-ignore */}
                            </md-list>
                        </div>
                        <div style={{
                            padding: "16px",
                            border: "1px solid #ad8882",
                            background: "#2d1b18",
                            borderRadius: "16px",
                            width: "400px",
                            height: "300px"
                        }}>
                            <h1 style={{fontSize: "28px", color: "#fcdbd6"}}>Statistiky</h1>
                            {/* @ts-ignore */}
                            <md-list style={{background: "transparent"}}>
                                <ul style={{color: "#ffb4a8", padding: "5px 10px"}}>
                                </ul>
                                {/* @ts-ignore */}
                            </md-list>
                        </div>
                        <div style={{
                            padding: "16px",
                            border: "1px solid #ad8882",
                            background: "#2d1b18",
                            borderRadius: "16px",
                            width: "400px",
                            height: "300px"
                        }}>
                            <h1 style={{fontSize: "28px", color: "#fcdbd6", paddingBottom: "5px"}}>Moje Tickety</h1>
                            {/* @ts-ignore */}
                            <md-list style={{background: "transparent", height: "calc(100% - 70px)", gap: "5px"}}>
                                {this.state.info.tickets ?
                                    this.state.info.tickets.length === 0 ? "" :
                                        this.state.info.tickets.map(function (Ticket: TicketArray) {
                                            return (
                                                <div style={{
                                                    padding: "8px",
                                                    border: "1px solid #5d3f3b",
                                                    background: "#5d3f3b",
                                                    borderRadius: "30px",
                                                    width: "100%",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    justifyContent: "space-between",
                                                }}>
                                                    <div style={{
                                                        display: "flex",
                                                        gap: "10px",
                                                        alignItems: "center",
                                                    }}>
                                                        {/* @ts-ignore */}
                                                        <md-icon>tag</md-icon>
                                                        <p>{Ticket.ticketId}</p>
                                                    </div>
                                                    {/* @ts-ignore */}
                                                    <md-filled-tonal-button style={{
                                                        padding: "10px 15px",
                                                        fontFamily: InterFont.style.fontFamily
                                                    }} trailing-icon={true}>
                                                        {/* @ts-ignore */}
                                                        <md-icon slot="icon">open_in_new</md-icon>
                                                        Zobrazit
                                                        {/* @ts-ignore */}
                                                    </md-filled-tonal-button>
                                                </div>
                                            )
                                        })
                                    : ""}
                                {/* @ts-ignore */}
                            </md-list>
                            <div style={{
                                display: "flex",
                                flexDirection: "row",
                                flexWrap: "nowrap",
                                alignItems: "center",
                                justifyContent: "flex-end",
                                height: "35px",
                            }}>
                                {/*@ts-ignore*/}
                                <md-filled-button style={{ padding: "10px 15px", fontFamily: InterFont.style.fontFamily}}>
                                    {/*@ts-ignore*/}
                                    <md-icon slot="icon">confirmation_number</md-icon>
                                    Moje Tickety
                                    {/*@ts-ignore*/}
                                </md-filled-button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}
