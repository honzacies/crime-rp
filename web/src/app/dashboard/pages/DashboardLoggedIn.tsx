"use client";
import TitlebarStyles from "../components/css/Titlebar.module.css";
import React, {createRef} from "react";
import getCookie from "@/app/utils/CookieManager";
import axios from "axios";
import Image from "next/image";
import TitlebarOption from "@/app/components/TitlebarOption";
import {InterFont} from "@/app/utils/InterFont";
import "@material/web/list/list-item.js";
import "@material/web/menu/menu.js";
import "@material/web/menu/menu-item.js";
import "@material/web/button/outlined-button.js";
import "@material/web/icon/icon.js";
import "@material/web/button/filled-button.js";
import "@material/web/list/list.js";
import "@material/web/list/list-item.js";
import {Avatar} from "@mui/material";
import {FastAverageColor} from "fast-average-color";
import {UserLoggedInDashboardWidget} from "@/app/dashboard/components/UserLoggedInWidget";

interface DashboardAppState {
    Sidebar: {
        LoggedAs: {
            MenuUserColor: string,
            MenuOpened: boolean,
            Authenticated: boolean,
            UserInfo: {
                isSteamLinked: boolean,
                permissions: {
                    isDeveloper: boolean,
                    viewDashboard: boolean,
                },
                discordProfile: {
                    avatar: string,
                    displayHexColor: string,
                    displayName: string,
                    username: string
                }
            }
        },
        ClickableButtons: {
            SidebarObecneButton: boolean,
            SidebarDiscordButton: boolean,
            SidebarSteamButton: boolean,
            SidebarPostavyButton: boolean,
            SidebarZadostiButton: boolean,
            SidebarStatistikyButton: boolean,
            SidebarTicketyButton: boolean
        }
    }
}

export default class DashboardLoggedIn extends React.Component {
    public state: DashboardAppState
    public MenuRef: any
    public ContainerRef: any

    constructor(props: any) {
        super(props);

        this.MenuRef = createRef()
        this.ContainerRef = createRef()

        this.state = {
            Sidebar: {
                LoggedAs: {
                    MenuUserColor: "transparent",
                    MenuOpened: false,
                    Authenticated: false,
                    UserInfo: {
                        isSteamLinked: false,
                        permissions: {
                            isDeveloper: false,
                            viewDashboard: false,
                        },
                        discordProfile: {
                            avatar: "",
                            displayHexColor: "",
                            displayName: "",
                            username: ""
                        }
                    }
                },
                ClickableButtons: {
                    SidebarObecneButton: true,
                    SidebarDiscordButton: false,
                    SidebarSteamButton: false,
                    SidebarPostavyButton: false,
                    SidebarStatistikyButton: false,
                    SidebarZadostiButton: false,
                    SidebarTicketyButton: false
                }
            }
        }
    }

    componentDidMount() {
        if (
            getCookie("UAT") !== null &&
            getCookie("UAT") !== "null" &&
            getCookie("UAT")?.trim() !== ""
        ) {
            axios
                .get("/api/RequestUserData", {
                    headers: {Authorization: getCookie("UAT")},
                })
                .then((Response) => {
                    if (Response.status !== 200) {
                        axios
                            .get("/api/RequestDiscordAuth")
                            .then((Response) => {
                                this.setState((OldState) => ({
                                    Titlebar: {
                                        // @ts-ignore
                                        ...OldState.Titlebar,
                                        AuthorizeDiscordButton: {
                                            hasLink: true,
                                            link: Response.data.url,
                                            isShown: true
                                        }
                                    }
                                }));
                            })
                            .catch((e) => {
                                if (e) {
                                    this.setState((OldState) => ({
                                        Titlebar: {
                                            // @ts-ignore
                                            ...OldState.Titlebar,
                                            LoggedAs: {
                                                hasLink: false,
                                                link: "",
                                                isShown: true
                                            }
                                        }
                                    }));
                                }
                            });
                    } else {
                        this.setState((OldState) => ({
                            Titlebar: {
                                // @ts-ignore
                                ...OldState.Titlebar,
                                LoggedAs: {
                                    Authenticated: true,
                                    UserInfo: {
                                        isSteamLinked: Response.data.isSteamLinked || false,
                                        permissions: {
                                            isDeveloper: Response.data.permissions.isDeveloper || false,
                                            viewDashboard: Response.data.permissions.viewDashboard || false,
                                        },
                                        discordProfile: {
                                            avatar: Response.data.userInfo.avatar,
                                            displayHexColor: Response.data.userInfo.displayHexColor,
                                            displayName: Response.data.userInfo.displayName,
                                            username: Response.data.userInfo.username
                                        }
                                    }
                                }
                            }
                        }));

                        if (Response.data.userInfo.avatar) {
                            const fac = new FastAverageColor()
                            fac.getColorAsync(Response.data.userInfo.avatar).then((PickedColor) => {
                                this.setState((OldState) => ({
                                    Titlebar: {
                                        // @ts-ignore
                                        ...OldState.Titlebar,
                                        LoggedAs: {
                                            // @ts-ignore
                                            ...OldState.Titlebar.LoggedAs,
                                            MenuUserColor: PickedColor.hex
                                        }
                                    }
                                }));
                            })
                        }
                    }
                })
                .catch((e) => {
                    if (e) {
                        this.setState((OldState) => ({
                            Titlebar: {
                                // @ts-ignore
                                ...OldState.Titlebar,
                                LoggedAs: {
                                    hasLink: false,
                                    link: "",
                                    isShown: true
                                }
                            }
                        }));
                    }
                });
        } else {
            axios
                .get("/api/RequestDiscordAuth")
                .then((Response) => {
                    this.setState((OldState) => ({
                        Titlebar: {
                            // @ts-ignore
                            ...OldState.Titlebar,
                            AuthorizeDiscordButton: {
                                hasLink: true,
                                link: Response.data.url,
                                isShown: true
                            }
                        }
                    }));
                })
                .catch((e) => {
                    if (e) {
                        this.setState((OldState) => ({
                            Titlebar: {
                                // @ts-ignore
                                ...OldState.Titlebar,
                                LoggedAs: {
                                    hasLink: false,
                                    link: "",
                                    isShown: true
                                }
                            }
                        }));
                    }
                });
        }
    }

    handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
        this.setState({anchorEl: event.currentTarget});
    };

    handleClose = () => {
        this.setState({anchorEl: null});
    };

    goToDashboard = () => {
        document.location.href = "/dashboard"
    }

    viewUserProfile = () => {
        document.location.href = "/muj-profil"
    }

    logOut = () => {
        console.log("not yet")
    }

    render() {
        return (
            <div>
                <div ref={this.ContainerRef}
                     style={{
                         background: "#2d1b18",
                         width: "100%",
                         position: "fixed",
                         top: "0",
                         bottom: "0",
                         zIndex: "0"
                     }}>
                    <div style={{
                        background: "transparent",
                        position: "absolute",
                        left: "0",
                        bottom: "0",
                        width: "300px",
                        height: "100%"
                    }}>
                        {/*@ts-ignore*/}
                        <md-list style={{background: "transparent"}}>
                            {/*@ts-ignore*/}
                            <md-list-item type="button" style={{
                                "--md-list-item-label-text-color": "#fcdbd6",
                                "--md-list-item-label-text-font": InterFont.style.fontFamily,
                                "borderRadius": "28px",
                                "--md-sys-color-on-surface": "#fcdbd6",
                                background: this.state.Sidebar.ClickableButtons.SidebarObecneButton ? "#44302c" : "transparent",
                                pointerEvents: this.state.Sidebar.ClickableButtons.SidebarObecneButton ? "none" : "auto"
                            }} onClick={() => {
                                this.setState((OldState) => ({
                                    Titlebar: {
                                        // @ts-ignore
                                        ...OldState.Titlebar,
                                    },
                                    Sidebar: {
                                        ClickableButtons: {
                                            // @ts-ignore
                                            SidebarObecneButton: true,
                                            SidebarDiscordButton: false,
                                            SidebarSteamButton: false,
                                            SidebarPostavyButton: false,
                                        }
                                    }
                                }));
                            }}>
                                Obecné
                                {/*@ts-ignore*/}
                                <md-icon slot="start" filled={this.state.Sidebar.ClickableButtons.SidebarObecneButton}
                                         style={{height: "24px", color: "#fcdbd6"}}
                                         className="rounded">account_circle
                                    {/*@ts-ignore*/}
                                </md-icon>
                                {/*@ts-ignore*/}
                            </md-list-item>
                            {/*@ts-ignore*/}
                            <md-list-item type="button" style={{
                                "--md-list-item-label-text-color": "#fcdbd6",
                                "--md-list-item-label-text-font": InterFont.style.fontFamily,
                                "borderRadius": "28px",
                                "--md-sys-color-on-surface": "#fcdbd6",
                                background: this.state.Sidebar.ClickableButtons.SidebarDiscordButton ? "#44302c" : "transparent",
                                pointerEvents: this.state.Sidebar.ClickableButtons.SidebarDiscordButton ? "none" : "auto"
                            }} onClick={() => {
                                this.setState((OldState) => ({
                                    Titlebar: {
                                        // @ts-ignore
                                        ...OldState.Titlebar,
                                    },
                                    Sidebar: {
                                        ClickableButtons: {
                                            // @ts-ignore
                                            SidebarObecneButton: false,
                                            SidebarDiscordButton: true,
                                            SidebarSteamButton: false,
                                            SidebarPostavyButton: false,
                                        }
                                    }
                                }));
                            }}>
                                Discord
                                <svg
                                    // @ts-ignore
                                    slot="start"
                                    xmlns="http://www.w3.org/2000/svg"
                                    version="1.0"
                                    width="24px"
                                    height="24px"
                                    viewBox="0 0 512.000000 512.000000"
                                    preserveAspectRatio="xMidYMid meet"
                                >
                                    <g
                                        transform="translate(0.000000,512.000000) scale(0.100000,-0.100000)"
                                        fill="#fcdbd6"
                                        stroke="none"
                                    >
                                        <path
                                            d="M1846 4059 c-387 -34 -756 -245 -1004 -574 -209 -278 -440 -1062 -469 -1591 -18 -333 155 -566 536 -720 171 -69 383 -115 531 -114 l55 1 105 130 c58 72 111 139 118 149 11 16 5 20 -65 45 -180 63 -358 172 -478 291 -42 42 -75 78 -72 80 2 2 44 -14 93 -37 186 -86 485 -191 710 -249 495 -128 939 -133 1369 -15 209 57 436 155 638 275 47 27 89 50 94 50 15 0 -114 -124 -189 -180 -89 -67 -258 -155 -375 -196 -46 -16 -83 -32 -83 -36 0 -4 46 -64 103 -134 56 -69 107 -133 114 -142 10 -12 30 -14 115 -9 321 18 696 164 866 337 156 158 212 343 183 600 -65 563 -264 1193 -462 1460 -228 309 -549 504 -929 565 -142 22 -171 20 -204 -14 l-27 -28 48 -13 c169 -46 487 -183 646 -279 82 -50 227 -151 216 -151 -4 0 -42 16 -85 36 -318 146 -660 243 -1019 291 -165 21 -619 24 -775 5 -358 -45 -698 -135 -973 -258 -144 -64 -135 -61 -118 -40 26 31 222 156 330 210 58 30 158 74 221 99 112 45 346 117 378 117 12 0 10 5 -8 25 -13 14 -28 24 -34 24 -6 -1 -51 -5 -100 -10z m99 -1325 c157 -40 265 -159 295 -321 46 -258 -195 -505 -443 -453 -242 50 -378 307 -288 542 50 130 207 242 346 247 17 1 58 -6 90 -15z m1441 -23 c89 -41 147 -99 192 -189 35 -72 37 -81 37 -171 -1 -120 -25 -188 -96 -265 -60 -66 -117 -101 -200 -122 -253 -65 -507 183 -460 448 21 119 86 218 182 275 116 69 231 77 345 24z"/>
                                    </g>
                                </svg>
                                {/*@ts-ignore*/}
                            </md-list-item>
                            {/*@ts-ignore*/}
                            <md-list-item type="button" style={{
                                "--md-list-item-label-text-color": "#fcdbd6",
                                "--md-list-item-label-text-font": InterFont.style.fontFamily,
                                "borderRadius": "28px",
                                "--md-sys-color-on-surface": "#fcdbd6",
                                background: this.state.Sidebar.ClickableButtons.SidebarSteamButton ? "#44302c" : "transparent",
                                pointerEvents: this.state.Sidebar.ClickableButtons.SidebarSteamButton ? "none" : "auto"
                            }} onClick={() => {
                                this.setState((OldState) => ({
                                    Titlebar: {
                                        // @ts-ignore
                                        ...OldState.Titlebar,
                                    },
                                    Sidebar: {
                                        ClickableButtons: {
                                            // @ts-ignore
                                            SidebarObecneButton: false,
                                            SidebarDiscordButton: false,
                                            SidebarSteamButton: true,
                                            SidebarPostavyButton: false,
                                        }
                                    }
                                }));
                            }}>
                                Steam
                                {/*@ts-ignore*/}
                                <svg slot="start" xmlns="http://www.w3.org/2000/svg" version="1.0" width="24px"
                                     height="24px"
                                     viewBox="0 0 932.000000 930.000000" preserveAspectRatio="xMidYMid meet">

                                    <g transform="translate(0.000000,930.000000) scale(0.100000,-0.100000)"
                                       fill="#fcdbd6" stroke="none">
                                        <path
                                            d="M4300 9294 c-833 -74 -1570 -334 -2260 -797 -461 -310 -944 -801 -1255 -1277 -431 -659 -675 -1347 -750 -2115 -7 -77 -12 -141 -12 -141 1 -1 564 -234 1250 -518 l1248 -515 77 44 c170 98 357 152 559 163 l132 7 571 830 570 829 0 93 c0 427 238 939 574 1231 287 252 585 391 941 443 113 17 385 16 490 0 400 -63 747 -239 1010 -512 225 -234 364 -474 449 -776 92 -328 75 -741 -43 -1060 -95 -256 -208 -436 -399 -634 -311 -325 -723 -511 -1182 -536 l-125 -6 -811 -579 -811 -579 -6 -122 c-36 -712 -691 -1270 -1404 -1198 -229 23 -420 91 -603 214 -88 60 -243 207 -307 291 -94 126 -173 287 -210 428 -9 37 -22 69 -28 72 -5 2 -399 164 -873 361 -475 196 -866 354 -869 351 -16 -16 152 -446 262 -671 400 -815 1014 -1484 1795 -1954 949 -572 2108 -782 3219 -582 242 44 435 95 702 187 326 112 694 291 984 479 896 580 1569 1452 1898 2460 138 423 204 785 226 1245 48 977 -222 1949 -772 2780 -381 577 -953 1115 -1542 1452 -114 65 -404 209 -528 262 -278 119 -654 230 -968 287 -294 53 -398 61 -784 64 -203 1 -390 1 -415 -1z"/>
                                        <path
                                            d="M6030 6986 c-324 -51 -591 -210 -783 -468 -270 -361 -304 -869 -85 -1268 143 -261 413 -477 700 -560 267 -76 543 -59 802 51 166 71 355 221 466 370 177 238 261 540 231 826 -50 469 -358 852 -806 1001 -157 53 -371 72 -525 48z m380 -307 c102 -25 261 -106 342 -173 269 -223 380 -572 293 -917 -25 -100 -106 -254 -179 -340 -108 -127 -258 -226 -421 -275 -82 -26 -104 -28 -255 -28 -161 -1 -167 0 -260 32 -262 91 -447 258 -546 494 -50 117 -64 181 -70 308 -13 250 73 476 249 658 147 151 333 240 557 266 63 7 213 -6 290 -25z"/>
                                        <path
                                            d="M3075 3834 c-44 -7 -106 -21 -138 -31 l-58 -18 288 -119 c397 -164 428 -181 539 -291 97 -95 154 -188 188 -306 102 -352 -58 -711 -389 -869 -141 -67 -314 -88 -467 -56 -50 11 -647 247 -691 273 -17 10 47 -104 89 -158 162 -211 391 -352 635 -390 117 -18 325 -6 430 25 341 100 594 357 688 696 83 295 20 618 -168 867 -157 208 -404 350 -666 382 -113 14 -178 13 -280 -5z"/>
                                    </g>
                                </svg>
                                {/*@ts-ignore*/}
                            </md-list-item>
                            {/*@ts-ignore*/}
                            <md-list-item type="button" style={{
                                "--md-list-item-label-text-color": "#fcdbd6",
                                "--md-list-item-label-text-font": InterFont.style.fontFamily,
                                "borderRadius": "28px",
                                "--md-sys-color-on-surface": "#fcdbd6",
                                background: this.state.Sidebar.ClickableButtons.SidebarPostavyButton ? "#44302c" : "transparent",
                                pointerEvents: this.state.Sidebar.ClickableButtons.SidebarPostavyButton ? "none" : "auto"
                            }} onClick={() => {
                                this.setState((OldState) => ({
                                    Titlebar: {
                                        // @ts-ignore
                                        ...OldState.Titlebar,
                                    },
                                    Sidebar: {
                                        ClickableButtons: {
                                            // @ts-ignore
                                            SidebarObecneButton: false,
                                            SidebarDiscordButton: false,
                                            SidebarSteamButton: false,
                                            SidebarPostavyButton: true,
                                        }
                                    }
                                }));
                            }}>
                                Postavy
                                {/*@ts-ignore*/}
                                <md-icon slot="start" filled={this.state.Sidebar.ClickableButtons.SidebarPostavyButton}
                                         style={{height: "24px", color: "#fcdbd6"}}
                                         className="rounded">sports_kabaddi
                                    {/*@ts-ignore*/}
                                </md-icon>
                                {/*@ts-ignore*/}
                            </md-list-item>
                            {/*@ts-ignore*/}
                            <md-list-item type="button" style={{
                                "--md-list-item-label-text-color": "#fcdbd6",
                                "--md-list-item-label-text-font": InterFont.style.fontFamily,
                                "borderRadius": "28px",
                                "--md-sys-color-on-surface": "#fcdbd6",
                                background: this.state.Sidebar.ClickableButtons.SidebarPostavyButton ? "#44302c" : "transparent",
                                pointerEvents: this.state.Sidebar.ClickableButtons.SidebarPostavyButton ? "none" : "auto"
                            }} onClick={() => {
                                this.setState((OldState) => ({
                                    Titlebar: {
                                        // @ts-ignore
                                        ...OldState.Titlebar,
                                    },
                                    Sidebar: {
                                        ClickableButtons: {
                                            // @ts-ignore
                                            SidebarObecneButton: false,
                                            SidebarDiscordButton: false,
                                            SidebarSteamButton: false,
                                            SidebarPostavyButton: false,
                                            SidebarZadostiButton: true,
                                            SidebarStatistikyButton: false,
                                            SidebarTicketyButton: false,
                                        }
                                    }
                                }));
                            }}>
                                Moje Žádosti
                                {/*@ts-ignore*/}
                                <md-icon slot="start" filled={this.state.Sidebar.ClickableButtons.SidebarPostavyButton}
                                         style={{height: "24px", color: "#fcdbd6"}}
                                         className="rounded">contact_support
                                    {/*@ts-ignore*/}
                                </md-icon>
                                {/*@ts-ignore*/}
                            </md-list-item>
                            {/*@ts-ignore*/}
                            <md-list-item type="button" style={{
                                "--md-list-item-label-text-color": "#fcdbd6",
                                "--md-list-item-label-text-font": InterFont.style.fontFamily,
                                "borderRadius": "28px",
                                "--md-sys-color-on-surface": "#fcdbd6",
                                background: this.state.Sidebar.ClickableButtons.SidebarPostavyButton ? "#44302c" : "transparent",
                                pointerEvents: this.state.Sidebar.ClickableButtons.SidebarPostavyButton ? "none" : "auto"
                            }} onClick={() => {
                                this.setState((OldState) => ({
                                    Titlebar: {
                                        // @ts-ignore
                                        ...OldState.Titlebar,
                                    },
                                    Sidebar: {
                                        ClickableButtons: {
                                            // @ts-ignore
                                            SidebarObecneButton: false,
                                            SidebarDiscordButton: false,
                                            SidebarSteamButton: false,
                                            SidebarPostavyButton: false,
                                            SidebarZadostiButton: false,
                                            SidebarStatistikyButton: true,
                                            SidebarTicketyButton: false,
                                        }
                                    }
                                }));
                            }}>
                                Statistiky
                                {/*@ts-ignore*/}
                                <md-icon slot="start" filled={this.state.Sidebar.ClickableButtons.SidebarPostavyButton}
                                         style={{height: "24px", color: "#fcdbd6"}}
                                         className="rounded">insert_chart
                                    {/*@ts-ignore*/}
                                </md-icon>
                                {/*@ts-ignore*/}
                            </md-list-item>
                            {/*@ts-ignore*/}
                            <md-list-item type="button" style={{
                                "--md-list-item-label-text-color": "#fcdbd6",
                                "--md-list-item-label-text-font": InterFont.style.fontFamily,
                                "borderRadius": "28px",
                                "--md-sys-color-on-surface": "#fcdbd6",
                                background: this.state.Sidebar.ClickableButtons.SidebarPostavyButton ? "#44302c" : "transparent",
                                pointerEvents: this.state.Sidebar.ClickableButtons.SidebarPostavyButton ? "none" : "auto"
                            }} onClick={() => {
                                this.setState((OldState) => ({
                                    Titlebar: {
                                        // @ts-ignore
                                        ...OldState.Titlebar,
                                    },
                                    Sidebar: {
                                        ClickableButtons: {
                                            // @ts-ignore
                                            SidebarObecneButton: false,
                                            SidebarDiscordButton: false,
                                            SidebarSteamButton: false,
                                            SidebarPostavyButton: false,
                                            SidebarZadostiButton: false,
                                            SidebarStatistikyButton: false,
                                            SidebarTicketyButton: true,
                                        }
                                    }
                                }));
                            }}>
                                Moje Tickety
                                {/*@ts-ignore*/}
                                <md-icon slot="start" filled={this.state.Sidebar.ClickableButtons.SidebarPostavyButton}
                                         style={{height: "24px", color: "#fcdbd6"}}
                                         className="rounded">confirmation_number
                                    {/*@ts-ignore*/}
                                </md-icon>
                                {/*@ts-ignore*/}
                            </md-list-item>
                            {/*@ts-ignore*/}
                        </md-list>
                    </div>
                    <div style={{
                        background: "#1f0f0c",
                        position: "absolute",
                        left: "305px",
                        bottom: "5px",
                        right: "5px",
                        top: "5px",
                        borderRadius: "16px",
                        overflowY: "auto"
                    }}>
                    </div>
                </div>
            </div>
        );
    }
}
