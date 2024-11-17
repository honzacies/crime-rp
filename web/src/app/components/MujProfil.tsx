"use client";
import React from "react";
import styles from "./css/MujProfil.module.css";

import {Inter} from "next/font/google";
import axios from "axios";
import getCookie from "@/app/utils/CookieManager";
import {FastAverageColor} from "fast-average-color";
import {Avatar, ButtonBase, Skeleton} from "@mui/material";
import {AddCircleOutline, Badge, Link, Tag} from "@mui/icons-material";
import {grey, red} from "@mui/material/colors"
import moment from "moment";
import formatString from "@/app/utils/TextManager";
import PersonRemoveIcon from '@mui/icons-material/PersonRemove';
import '@material/web/button/filled-button.js';
import {InterFont} from "@/app/utils/InterFont";

const inter = Inter({
    subsets: ["latin"],
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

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
            guildMemberRoles: { color: string; id: string; name: string }[];
            authorizedAt: Date;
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
                    userStatus: {
                        status: "",
                        activities: [],
                    },
                    guildMemberRoles: [],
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
            },
            componentState: {
                bannerColor: "#000000",
                steamBannerColor: "#000000"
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
            <div className={styles.container}>
                <div className={styles.mujProfilComponent}>
                    <div style={{position: "relative", width: "100%"}}>
                        <h1 style={{textAlign: "center"}}>Můj Profil</h1>
                        <div
                            style={{
                                borderRadius: "16px",
                                marginTop: "10px",
                                display: "flex",
                                flexDirection: "row",
                                justifyContent: "center",
                                alignItems: "center",
                                gap: "10px",
                            }}
                        >
                            <div
                                style={{
                                    padding: "10px",
                                    borderRadius: "8px",
                                    width: "350px",
                                }}
                            >
                                <div
                                    style={{
                                        border: "1px solid " + grey[900],
                                        background: "transparent",
                                        borderRadius: "10px",
                                        height: "570px",
                                    }}
                                >
                                    <div
                                        style={{
                                            background: this.state.componentState.bannerColor,
                                            width: "100%",
                                            borderTopLeftRadius: "10px",
                                            borderTopRightRadius: "10px",
                                            height: "100px",
                                        }}
                                    >
                                        <div
                                            style={{
                                                background: "#0e0e0e",
                                                width: "100px",
                                                height: "100px",
                                                borderRadius: "100px",
                                                position: "relative",
                                                left: "10px",
                                                top: "70%",
                                                display: "flex",
                                                flexDirection: "row",
                                                alignItems: "center",
                                                justifyContent: "center",
                                            }}
                                        >
                                            {this.state.isLoaded ? <Avatar
                                                sx={{
                                                    width: "90px",
                                                    height: "90px",
                                                }}
                                                src={this.state.apiResponse.discord.avatar}
                                            ></Avatar> : <Skeleton variant="circular" sx={{
                                                bgcolor: "#ffffff40",
                                                width: "90px",
                                                height: "90px"
                                            }}></Skeleton>}
                                        </div>
                                        <div style={{
                                            width: "100%",
                                            display: "flex",
                                            alignItems: "center",
                                            height: "60px",
                                            justifyContent: "flex-end",
                                            paddingRight: "10px",
                                        }}>
                                            {this.state.isLoaded ?
                                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 127.14 96.36"
                                                     width="30px" height="30px">
                                                    <path fill="#fff"
                                                          d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z"/>
                                                </svg> : ""}
                                        </div>
                                    </div>
                                    <div style={{padding: "10px", marginTop: "80px"}}>
                                        <div
                                            style={{
                                                display: "flex",
                                                flexDirection: "row",
                                                gap: "10px",
                                                alignItems: "center",
                                            }}
                                        >
                                            {this.state.isLoaded ? <h1 style={{fontSize: "22px"}}>
                                                {this.state.apiResponse.discord.displayName}
                                            </h1> : <Skeleton variant="text" sx={{
                                                fontSize: "22px",
                                                width: "150px",
                                                bgcolor: "#ffffff40"
                                            }}></Skeleton>}
                                            {this.state.isLoaded ? <div
                                                style={{
                                                    width: "15px",
                                                    height: "15px",
                                                    borderRadius: "10px",
                                                    position: "relative",
                                                    justifyContent: "center",
                                                    alignItems: "center",
                                                    background:
                                                    // @ts-ignore
                                                        colors[this.state.apiResponse.discord.userStatus.status],
                                                }}
                                            ></div> : ""}
                                        </div>
                                        {this.state.isLoaded ? <p
                                            style={{
                                                color: "#ffffff80",
                                                fontSize: "16px",
                                            }}
                                        >
                                            {"@" + this.state.apiResponse.discord.username}
                                        </p> : <Skeleton variant="text"
                                                         sx={{fontSize: "16px", width: "100px", bgcolor: "#ffffff20"}}>
                                        </Skeleton>}
                                        <div style={{paddingTop: "10px"}}></div>
                                        {this.state.isLoaded ? <div
                                            style={{
                                                display: "flex",
                                                flexWrap: "wrap",
                                                background: grey[900],
                                                borderRadius: "10px",
                                                padding: "10px",
                                                flexDirection: "column",
                                                gap: "10px"
                                            }}
                                        >
                                            <p>Role</p>
                                            <div style={{
                                                display: "flex",
                                                flexDirection: "row",
                                                rowGap: "2px",
                                                gap: "2px",
                                                flexWrap: "wrap"
                                            }}>
                                                {this.state.apiResponse.discord.guildMemberRoles.filter((Role) => Role.name !== "@everyone").map(
                                                    (Role) => (
                                                        <div
                                                            style={{
                                                                display: "flex",
                                                                flexDirection: "row",
                                                                gap: "5px",
                                                                alignItems: "center",
                                                                border: "1px solid " + Role.color + "80",
                                                                background: `${Role.color}80`,
                                                                padding: "5px",
                                                                width: "fit-content",
                                                                borderRadius: "10px",
                                                            }}
                                                        >
                                                            <div
                                                                style={{
                                                                    background: Role.color,
                                                                    width: "10px",
                                                                    height: "10px",
                                                                    borderRadius: "10px",
                                                                }}
                                                            ></div>
                                                            <p style={{fontSize: "12px"}}>{Role.name}</p>
                                                        </div>
                                                    )
                                                )}
                                            </div>
                                        </div> : <div
                                            style={{
                                                display: "flex",
                                                flexDirection: "row",
                                                flexWrap: "wrap",
                                                gap: "5px",
                                            }}
                                        >
                                            <Skeleton variant="text" sx={{
                                                fontSize: "16px",
                                                width: "80px",
                                                height: "40px",
                                                bgcolor: "#ffffff40",
                                                border: "1px solid #292b2e",
                                                borderRadius: "10px"
                                            }}>
                                            </Skeleton>
                                            <Skeleton variant="text" sx={{
                                                fontSize: "16px",
                                                width: "80px",
                                                height: "40px",
                                                bgcolor: "#ffffff40",
                                                border: "1px solid #292b2e",
                                                borderRadius: "10px"
                                            }}>
                                            </Skeleton>
                                        </div>}
                                        <div style={{paddingTop: "10px"}}></div>
                                        {this.state.apiResponse.discord.activities.length > 0 ? <div
                                            style={{
                                                borderRadius: "10px",
                                                background: grey[900],
                                                padding: "10px"
                                            }}
                                        >
                                            {this.state.isLoaded ? <h1
                                                style={{
                                                    color: "white",
                                                    fontWeight: "400",
                                                    fontSize: "16px",
                                                }}
                                            >
                                                {this.state.apiResponse.discord.userStatus.activities.length > 0 ? this.state.apiResponse.discord.userStatus.activities[0] ? `${activityTypes[this.state.apiResponse.discord.userStatus.activities[0].type]} ${this.state.apiResponse.discord.userStatus
                                                    .activities[0].name}` : "" : ""}
                                            </h1> : <Skeleton variant="text" sx={{
                                                bgcolor: "#ffffff40",
                                                fontSize: "16px",
                                                fontWeight: "400",
                                                width: "100px",
                                                height: "30px"
                                            }}></Skeleton>}
                                            <div
                                                style={{
                                                    marginTop: "10px",
                                                    background: "#2e2e2e",
                                                    padding: "10px",
                                                    borderRadius: "8px",
                                                    display: "flex",
                                                    flexDirection: "row",
                                                    gap: "15px",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <div>
                                                    {this.state.isLoaded ?
                                                        <img className={styles.forceImageShow} onError={(event) => {
                                                            // @ts-ignore
                                                            event.target.src = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/wcAAgEB/ovE5sUAAAAASUVORK5CYII="
                                                        }}
                                                             src={
                                                                 this.state.apiResponse.discord.userStatus.activities[0] && this.state.apiResponse.discord.userStatus.activities[0].assets.largeImage ? this.state.apiResponse.discord.userStatus.activities[0].assets.largeImage
                                                                     .replace(
                                                                         "spotify:",
                                                                         "https://i.scdn.co/image/"
                                                                     )
                                                                     .includes("https/")
                                                                     ? "https://" +
                                                                     this.state.apiResponse.discord.userStatus.activities[0].assets.largeImage.split(
                                                                         "https/"
                                                                     )[1]
                                                                     : this.state.apiResponse.discord.userStatus.activities[0].assets.largeImage.replace(
                                                                         "spotify:",
                                                                         "https://i.scdn.co/image/"
                                                                     ) : ""
                                                             }
                                                             style={{borderRadius: "5px"}}
                                                             width={80}
                                                             height={80}
                                                             alt="image"
                                                        /> : <Skeleton variant="rounded" sx={{
                                                            width: "80px",
                                                            height: "80px",
                                                            bgcolor: "#ffffff40",
                                                            borderRadius: "5px"
                                                        }}></Skeleton>}
                                                </div>
                                                <div>
                                                    {this.state.isLoaded ? <h2
                                                        style={{
                                                            fontSize: "16px",
                                                            fontWeight: "500",
                                                            width: "160px"
                                                        }}
                                                    >
                                                        {
                                                            this.state.apiResponse.discord.userStatus.activities[0] && this.state.apiResponse.discord.userStatus
                                                                .activities[0].details ? formatString(this.state.apiResponse.discord.userStatus
                                                                .activities[0].details, 50) : ""
                                                        }
                                                    </h2> : <Skeleton variant="text" sx={{
                                                        fontSize: "14px",
                                                        fontWeight: "500",
                                                        bgcolor: "#ffffff40",
                                                        width: "160px"
                                                    }}></Skeleton>}
                                                    {this.state.isLoaded ? <p
                                                        style={{
                                                            fontSize: "12px",
                                                            fontWeight: "400",
                                                        }}
                                                    >
                                                        {this.state.apiResponse.discord.userStatus.activities[0] && formatString(this.state.apiResponse.discord.userStatus.activities[0].state, 40) ? this.state.apiResponse.discord.userStatus.activities[0].state
                                                            .split(";")
                                                            .join(",") : ""}
                                                    </p> : <Skeleton variant="text" sx={{
                                                        fontSize: "12px",
                                                        bgcolor: "#ffffff20",
                                                        width: "100px",
                                                        fontWeight: "400"
                                                    }}></Skeleton>}
                                                </div>
                                            </div>
                                        </div> : ""}
                                        <div
                                            style={{
                                                display: "flex",
                                                flexDirection: "row",
                                                alignItems: "center",
                                                justifyContent: "flex-start",
                                                width: "100%",
                                            }}
                                        >
                                            {this.state.isLoaded ? <p
                                                style={{
                                                    display: "flex",
                                                    flexDirection: "row",
                                                    alignItems: "center",
                                                    gap: "5px",
                                                    fontSize: "16px",
                                                    marginTop: "10px",
                                                    background: grey[900],
                                                    padding: "10px",
                                                    width: "100%",
                                                    borderRadius: "10px"
                                                }}
                                            >
                                                <AddCircleOutline fontSize="small"/>{" "}
                                                {this.state.apiResponse.discord.authorizedAt
                                                    ? moment(
                                                        this.state.apiResponse.discord.authorizedAt
                                                    ).format("DD/MM/YYYY HH:mm:ss")
                                                    : ""}
                                            </p> : <Skeleton variant="text" sx={{
                                                fontSize: "16px",
                                                bgcolor: "#ffffff40",
                                                width: "200px",
                                                height: "30px"
                                            }}></Skeleton>}
                                        </div>
                                    </div>
                                </div>
                            </div>
                            {this.state.apiResponse.isSteamLinked ? <div
                                style={{
                                    padding: "10px",
                                    borderRadius: "8px",
                                    width: "350px",
                                }}
                            >
                                <div
                                    style={{
                                        background: "#0e0e0e",
                                        borderRadius: "10px",
                                        height: "570px",
                                        border: "1px solid " + grey[900],
                                    }}
                                >
                                    <div
                                        style={{
                                            background: this.state.componentState.steamBannerColor,
                                            width: "100%",
                                            borderTopLeftRadius: "10px",
                                            borderTopRightRadius: "10px",
                                            height: "100px",
                                        }}
                                    >
                                        <div
                                            style={{
                                                background: "#0e0e0e",
                                                width: "100px",
                                                height: "100px",
                                                borderRadius: "100px",
                                                position: "relative",
                                                left: "10px",
                                                top: "70%",
                                                display: "flex",
                                                flexDirection: "row",
                                                alignItems: "center",
                                                justifyContent: "center",
                                            }}
                                        >
                                            {this.state.isLoaded ? <Avatar
                                                sx={{
                                                    width: "90px",
                                                    height: "90px",
                                                    objectFit: "cover"
                                                }}
                                                src={this.state.apiResponse.steam.avatar}
                                            ></Avatar> : <Skeleton variant="circular" sx={{
                                                width: "90px",
                                                height: "90px",
                                                bgcolor: "#ffffff40"
                                            }}></Skeleton>}
                                        </div>
                                        <div style={{
                                            width: "100%",
                                            display: "flex",
                                            alignItems: "center",
                                            height: "60px",
                                            justifyContent: "flex-end",
                                            paddingRight: "10px",
                                        }}>
                                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 65 65" fill="#fff"
                                                 width="30px" height="30px">
                                                <defs>
                                                    <linearGradient id="A" x2="50%" x1="50%" y2="100%" y1="0%">
                                                        <stop stopColor="#111d2e" offset="0%"/>
                                                        <stop stopColor="#051839" offset="21.2%"/>
                                                        <stop stopColor="#0a1b48" offset="40.7%"/>
                                                        <stop stopColor="#132e62" offset="58.1%"/>
                                                        <stop stopColor="#144b7e" offset="73.8%"/>
                                                        <stop stopColor="#136497" offset="87.3%"/>
                                                        <stop stopColor="#1387b8" offset="100%"/>
                                                    </linearGradient>
                                                </defs>
                                                <symbol id="B">
                                                    <g>
                                                        <path
                                                            d="M1.305 41.202C5.259 54.386 17.488 64 31.959 64c17.673 0 32-14.327 32-32s-14.327-32-32-32C15.001 0 1.124 13.193.028 29.874c2.074 3.477 2.879 5.628 1.275 11.328z"
                                                            fill="url(#A)"
                                                        />
                                                        <path
                                                            d="M30.31 23.985l.003.158-7.83 11.375c-1.268-.058-2.54.165-3.748.662a8.14 8.14 0 0 0-1.498.8L.042 29.893s-.398 6.546 1.26 11.424l12.156 5.016c.6 2.728 2.48 5.12 5.242 6.27a8.88 8.88 0 0 0 11.603-4.782 8.89 8.89 0 0 0 .684-3.656L42.18 36.16l.275.005c6.705 0 12.155-5.466 12.155-12.18s-5.44-12.16-12.155-12.174c-6.702 0-12.155 5.46-12.155 12.174zm-1.88 23.05c-1.454 3.5-5.466 5.147-8.953 3.694a6.84 6.84 0 0 1-3.524-3.362l3.957 1.64a5.04 5.04 0 0 0 6.591-2.719 5.05 5.05 0 0 0-2.715-6.601l-4.1-1.695c1.578-.6 3.372-.62 5.05.077 1.7.703 3 2.027 3.696 3.72s.692 3.56-.01 5.246M42.466 32.1a8.12 8.12 0 0 1-8.098-8.113 8.12 8.12 0 0 1 8.098-8.111 8.12 8.12 0 0 1 8.1 8.111 8.12 8.12 0 0 1-8.1 8.113m-6.068-8.126a6.09 6.09 0 0 1 6.08-6.095c3.355 0 6.084 2.73 6.084 6.095a6.09 6.09 0 0 1-6.084 6.093 6.09 6.09 0 0 1-6.081-6.093z"
                                                        />
                                                    </g>
                                                </symbol>
                                                <use xlinkHref="#B" x="0.5" y="0.5"/>
                                            </svg>
                                        </div>
                                    </div>
                                    <div style={{padding: "10px", marginTop: "80px"}}>
                                        {this.state.isLoaded ? <h1 style={{fontSize: "22px"}}>
                                            {this.state.apiResponse.steam.username}
                                        </h1> : <Skeleton variant="text" sx={{
                                            fontSize: "22px",
                                            width: "150px",
                                            bgcolor: "#ffffff40",
                                        }}></Skeleton>}
                                        {this.state.isLoaded ?
                                            <a target="_blank" href={this.state.apiResponse.steam.profileUrl} style={{
                                                color: "#ffffff80",
                                                fontSize: "14px",
                                                display: "flex",
                                                flexDirection: "row",
                                                alignItems: "center",
                                                gap: "5px",
                                                paddingBottom: "10px",
                                                width: "fit-content"
                                            }}>
                                                <Link/>
                                                <p>Link na profil</p>
                                            </a> : <Skeleton variant="text" sx={{
                                                fontSize: "14px",
                                                width: "100px",
                                                bgcolor: "#ffffff20",
                                            }}></Skeleton>}
                                        <div style={{
                                            display: "flex",
                                            flexDirection: "column",
                                            gap: "10px",
                                            background: grey[900],
                                            padding: "10px",
                                            borderRadius: "10px",
                                            marginTop: this.state.isLoaded ? "0" : "10px"
                                        }}>
                                            <p>Základní Informace</p>
                                            <div style={{padding: "10px", background: "#2e2e2e", borderRadius: "10px"}}>
                                                {this.state.isLoaded ? <p style={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: "5px",
                                                        fontSize: "14px",
                                                    }}><Badge
                                                        fontSize="small"/> {this.state.apiResponse.steam.steamId}</p> :
                                                    <Skeleton variant="text" sx={{
                                                        fontSize: "14px",
                                                        bgcolor: "#ffffff40",
                                                        width: "200px",
                                                        height: "30px"
                                                    }}></Skeleton>
                                                }
                                                {this.state.isLoaded ?
                                                    <p style={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                        gap: "5px",
                                                        fontSize: "14px",
                                                        paddingTop: "10px"
                                                    }}><Tag
                                                        fontSize="small"/> {"0x" + BigInt(this.state.apiResponse.steam.steamId).toString(16)}
                                                    </p> : <Skeleton variant="text" sx={{
                                                        bgcolor: "#ffffff40",
                                                        fontSize: "14px",
                                                        width: "200px",
                                                        height: "30px"
                                                    }}></Skeleton>}
                                                <div
                                                    style={{
                                                        display: "flex",
                                                        flexDirection: "row",
                                                        alignItems: "center",
                                                        justifyContent: "flex-start",
                                                        width: "100%",
                                                    }}
                                                >
                                                    {this.state.isLoaded ? <p
                                                        style={{
                                                            display: "flex",
                                                            flexDirection: "row",
                                                            alignItems: "center",
                                                            gap: "5px",
                                                            fontSize: "14px",
                                                            marginTop: "10px"
                                                        }}
                                                    >
                                                        <AddCircleOutline fontSize="small"/>
                                                        {this.state.apiResponse.steam.authorized
                                                            ? moment(
                                                                this.state.apiResponse.steam.authorized
                                                            ).format("DD/MM/YYYY HH:mm:ss")
                                                            : ""}
                                                    </p> : <Skeleton variant="text" sx={{
                                                        fontSize: "14px",
                                                        bgcolor: "#ffffff40",
                                                        width: "200px",
                                                        height: "30px"
                                                    }}></Skeleton>}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div style={{position: "relative", padding: "10px"}}>
                                        {/*@ts-ignore*/}
                                        <md-filled-button style={{
                                            fontFamily: InterFont.style.fontFamily,
                                            fontWeight: "400",
                                            padding: "10px",
                                            "--_container-color": red[600],
                                        }}>
                                            <div style={{
                                                display: "flex",
                                                flexDirection: "row",
                                                flexWrap: "nowrap",
                                                alignItems: "center",
                                                justifyContent: "center",
                                                gap: "5px"
                                            }}>
                                                <PersonRemoveIcon style={{fontSize: "18px"}}/>
                                                <p style={{fontSize: "14px"}}>Odpojit Účet</p>
                                            </div>
                                            {/*@ts-ignore*/}
                                        </md-filled-button>
                                    </div>
                                </div>
                            </div> : ""}
                            <div
                                style={{
                                    border: "none",
                                    padding: "10px",
                                    borderRadius: "8px",
                                    width: "350px",
                                }}
                            >
                                <div style={{
                                    height: "550px",
                                    display: "flex",
                                    flexDirection: "column",
                                    justifyContent: "space-between",
                                    alignItems: "center"
                                }}>
                                    <ButtonBase className={inter.className} sx={{
                                        height: "150px",
                                        width: "350px",
                                        borderRadius: "50px",
                                        border: "1px solid #2e2e2e",
                                        padding: "20px",
                                        marginLeft: "30px",
                                        display: "flex",
                                        flexDirection: "row",
                                        flexWrap: "nowrap",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        cursor: "pointer",
                                        background: "transparent",
                                        color: "white",
                                        transition: "0.2s all",
                                        "&:hover": {
                                            background: "#2e2e2e",
                                        },
                                        textAlign: "center",
                                        fontSize: "16px"
                                    }}>
                                        <div>
                                            <h2>Moje postavy</h2>
                                            <p>Mrkni na svůj seznam postav</p>
                                        </div>
                                    </ButtonBase>
                                    <ButtonBase className={inter.className} sx={{
                                        height: "150px",
                                        width: "350px",
                                        borderRadius: "50px",
                                        border: "1px solid #2e2e2e",
                                        padding: "20px",
                                        marginLeft: "30px",
                                        display: "flex",
                                        flexDirection: "row",
                                        flexWrap: "nowrap",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        cursor: "pointer",
                                        background: "transparent",
                                        color: "white",
                                        transition: "0.2s all",
                                        "&:hover": {
                                            background: "#2e2e2e",
                                        },
                                        textAlign: "center",
                                        fontSize: "16px"
                                    }}>
                                        <div>
                                            <h2>Moje postavy</h2>
                                            <p>Mrkni na svůj seznam postav</p>
                                        </div>
                                    </ButtonBase>
                                    <ButtonBase className={inter.className} sx={{
                                        height: "150px",
                                        width: "350px",
                                        borderRadius: "50px",
                                        border: "1px solid #2e2e2e",
                                        padding: "20px",
                                        marginLeft: "30px",
                                        display: "flex",
                                        flexDirection: "row",
                                        flexWrap: "nowrap",
                                        alignItems: "center",
                                        justifyContent: "center",
                                        cursor: "pointer",
                                        background: "transparent",
                                        color: "white",
                                        transition: "0.2s all",
                                        "&:hover": {
                                            background: "#2e2e2e",
                                        },
                                        textAlign: "center",
                                        fontSize: "16px"
                                    }}>
                                        <div>
                                            <h2>Moje žádosti</h2>
                                            <p>Mrkni na svoje žádosti</p>
                                        </div>
                                    </ButtonBase>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        )
    }
}
