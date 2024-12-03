"use client";
import React from "react";
import styles from "./css/MujProfil.module.css";

import {Inter} from "next/font/google";
import axios from "axios";
import getCookie from "@/app/utils/CookieManager";
import {FastAverageColor} from "fast-average-color";
import {Avatar, ButtonBase, Skeleton} from "@mui/material";
import "@material/web/list/list.js";
import "@material/web/list/list-item.js";
import "@material/web/icon/icon.js";
import "@material/web/button/filled-button.js";
import "@material/web/button/text-button.js";
import {InterFont} from "@/app/utils/InterFont";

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
    isLoaded: boolean;
    apiResponse: {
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
                level: number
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
    componentState: {
        bannerColor: string;
        steamBannerColor: string;
    };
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

export default class MujProfil extends React.Component {
    public state: MujProfilState;

    constructor(props: any) {
        super(props);

        // @ts-ignore
        this.state = {
            isLoaded: false,
            apiResponse: {
                // @ts-ignore
                discord: {
                    avatar: "",
                    displayName: "",
                    username: "",
                    displayHexColor: "",
                    isOnGuild: false,
                    userStatus: {
                        status: "",
                        activities: [],
                    },
                    guildMemberRoles: [],
                    authorizedAt: "",
                    leveling: {
                        currentXp: 0,
                        requiredXp: 100,
                        level: 0
                    },
                    isUserWhitelisted: false,
                    isUserPartOfStaff: false
                },
                isSteamLinked: false,
                steam: {
                    authorized: undefined,
                    steamId: "",
                    username: "",
                    profileUrl: "",
                    avatar: "",
                    location: "",
                },
                zadosti: {
                    list: []
                },
                tickets: []
            },
        };
    }

    componentDidMount() {
        axios
            .get("/api/RequestMyProfile", {
                headers: {Authorization: getCookie("UAT")},
            })
            .then((ApiResponse) => {
                this.setState(
                    {isLoaded: true, apiResponse: ApiResponse.data},
                    async () => {
                        const fac = new FastAverageColor();
                        await fac
                            .getColorAsync(ApiResponse.data.discord.avatar)
                            .then((color) => {
                                this.setState({componentState: {bannerColor: color.hex}});
                            });

                        if (this.state.apiResponse.isSteamLinked) {
                            await fac
                                .getColorAsync(ApiResponse.data.steam.avatar)
                                .then((color) => {
                                    this.setState({
                                        componentState: {
                                            bannerColor: this.state.componentState.bannerColor,
                                            steamBannerColor: color.hex
                                        }
                                    });
                                });
                        }
                    }
                );
            })
            .catch((e) => {
                if (e) {
                    console.log(e);
                }
            });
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
                        <Avatar src={this.state.apiResponse.discord.avatar} style={{width: "100px", height: "100px"}}/>
                        <h1 style={{ paddingBottom: "30px" }}>Vítej, {this.state.apiResponse.discord.displayName}</h1>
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
                                {this.state.apiResponse.discord.isOnGuild ? (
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
                                            className="rounded">done_outline
                                            {/*@ts-ignore*/}
                                        </md-icon>
                                        <div>
                                            <p style={{color: "#fcdbd6"}}>Jsi na našem Discord serveru. Máš přístup ke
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
                                            style={{fontSize: "80px", width: "80px", height: "80px", color: "#fcdbd6"}}
                                            className="rounded">warning
                                            {/*@ts-ignore*/}
                                        </md-icon>
                                        <div>
                                            <p style={{color: "#fcdbd6"}}>Nejsi na našem Discord serveru! Ztrácíš tím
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
                            {this.state.apiResponse.isSteamLinked ? (
                                <div style={{
                                    position: "relative",
                                    height: "calc(100% - 35px)",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center"
                                }}>
                                    {/*@ts-ignore*/}
                                    <md-icon style={{fontSize: "80px", width: "80px", height: "80px", color: "#fcdbd6"}}
                                             className="rounded">done_outline
                                        {/*@ts-ignore*/}
                                    </md-icon>
                                    <div>
                                        <p style={{color: "#fcdbd6"}}>Tvůj Steam účet byl propojen s tvým profilem, vše
                                            je v pořádku.</p>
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
                                    <md-icon style={{fontSize: "80px", width: "80px", height: "80px", color: "#fcdbd6"}}
                                             className="rounded">warning
                                        {/*@ts-ignore*/}
                                    </md-icon>
                                    <div>
                                        <p style={{color: "#fcdbd6"}}>Tvůj Steam účet není propojen s tvým profilem,
                                            propoj si ho ještě dnes!</p>
                                    </div>
                                </div>
                            )}
                        </div>
                        <div style={{
                            padding: "16px",
                            border: "1px solid #ad8882",
                            background: "#2d1b18",
                            borderRadius: "16px",
                            width: "400px",
                            height: "300px"
                        }}>
                            <h1 style={{fontSize: "28px", color: "#fcdbd6"}}>Postavy</h1>
                            {!this.state.apiResponse.discord.isOnGuild ? (
                                <div style={{
                                    position: "relative",
                                    height: "calc(100% - 35px)",
                                    display: "flex",
                                    flexDirection: "column",
                                    alignItems: "center",
                                    justifyContent: "center"
                                }}>
                                    {/*@ts-ignore*/}
                                    <md-icon style={{fontSize: "80px", width: "80px", height: "80px", color: "#fcdbd6"}}
                                             className="rounded">done_outline
                                        {/*@ts-ignore*/}
                                    </md-icon>
                                    <div>
                                        <p style={{color: "#fcdbd6"}}>Jsi na našem Discord serveru. Náš bot tě díky tomu
                                            dokáže jednoduše poznat a
                                            máš přístup ke všem funkcím.</p>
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
                                    <md-icon style={{fontSize: "80px", width: "80px", height: "80px", color: "#fcdbd6"}}
                                             className="rounded">warning
                                        {/*@ts-ignore*/}
                                    </md-icon>
                                    <div>
                                        <p style={{color: "#fcdbd6"}}>Zatím nemáš ještě žádné postavy. Ale neboj, to se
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
                            <h1 style={{fontSize: "28px", color: "#fcdbd6"}}>Moje Tickety</h1>
                            {/* @ts-ignore */}
                            <md-list style={{background: "transparent"}}>
                                {this.state.apiResponse.tickets ?
                                    this.state.apiResponse.tickets.length === 0 ? "" :
                                    this.state.apiResponse.tickets.map(function (Ticket: TicketArray) {
                                        return (
                                            <div style={{
                                                padding: "16px",
                                                border: "1px solid #5d3f3b",
                                                background: "#5d3f3b",
                                                borderRadius: "30px",
                                                width: "100%",
                                                display: "flex",
                                                alignItems: "center",
                                                justifyContent: "space-between",
                                            }}>
                                                <h1></h1>
                                            </div>
                                        )
                                    })
                                : ""}
                            {/* @ts-ignore */}
                            </md-list>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}
