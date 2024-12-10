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
import MujProfilObecne from "../muj-profil/components/MujProfilObecne";
import {DecryptData} from "@/app/utils/Encryption";
import {IntroduceMyself, RequestDiscordAuth, RequestMyProfile, RequestUserData} from "@/app/utils/API";
import {createRoot} from "react-dom/client";
import {VypadekErrorNotification} from "@/app/components/ErrorNotification";
import MujProfilDiscord from "@/app/muj-profil/components/MujProfilDiscord";

interface MujProfilAppState {
    client_sk: string;
    Titlebar: {
        ClickableButtons: {
            MenuDomuButton: boolean,
            MenuServeryButton: boolean,
            MenuPravidlaButton: boolean,
            MenuBanlistButton: boolean,
            MenuVIPButton: boolean,
            MenuKontaktButton: boolean,
            MenuVybaveniButton: boolean,
        },
        AuthorizeDiscordButton: {
            hasLink: boolean,
            link: string,
            isShown: boolean
        },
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
                    username: string,
                    isOnGuild: boolean
                }
            }
        }
    },
    Sidebar: {
        ClickableButtons: {
            SidebarObecneButton: boolean,
            SidebarDiscordButton: boolean,
            SidebarSteamButton: boolean,
            SidebarPostavyButton: boolean,
            SidebarZadostiButton: boolean,
            SidebarStatistikyButton: boolean,
            SidebarTicketyButton: boolean
        }
    },
    MujProfil: {
        isLoaded: boolean,
        discord: {
            avatar: string;
            displayName: string;
            username: string;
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
    }
}

export default class MujProfilPage extends React.Component {
    public state: MujProfilAppState
    public MenuRef: any
    public ContainerRef: any
    public RendererRef: any

    constructor(props: any) {
        super(props);

        this.MenuRef = createRef()
        this.ContainerRef = createRef()
        this.RendererRef = createRef()

        this.state = {
            Titlebar: {
                ClickableButtons: {
                    MenuDomuButton: false,
                    MenuServeryButton: false,
                    MenuPravidlaButton: false,
                    MenuBanlistButton: false,
                    MenuVIPButton: false,
                    MenuKontaktButton: false,
                    MenuVybaveniButton: false
                },
                AuthorizeDiscordButton: {
                    hasLink: false,
                    link: "",
                    isShown: true
                },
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
                            username: "",
                            isOnGuild: false
                        }
                    }
                }
            },
            Sidebar: {
                ClickableButtons: {
                    SidebarObecneButton: true,
                    SidebarDiscordButton: false,
                    SidebarSteamButton: false,
                    SidebarPostavyButton: false,
                    SidebarStatistikyButton: false,
                    SidebarZadostiButton: false,
                    SidebarTicketyButton: false
                }
            },
            MujProfil: {
                isLoaded: false,
                discord: {
                    avatar: "",
                    displayName: "",
                    username: "",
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
            client_sk: ""
        }
    }

    requestRenderObecne(sk: string) {
        createRoot(this.RendererRef.current).render(<MujProfilObecne info={this.state.MujProfil} sk={sk}/>)
    }

    requestRenderDiscord(sk: string) {
        createRoot(this.RendererRef.current).render(<MujProfilDiscord info={this.state.MujProfil} sk={sk}/>)
    }

    componentDidMount() {
        if (localStorage.getItem('device_id') === null) {
            console.log(`[Client] Představuji se API s novým device ID!`)
            localStorage.setItem('device_id', btoa(btoa(crypto.randomUUID()) + ":" + btoa(JSON.stringify({
                userAgent: navigator.userAgent || undefined,
                width: screen.width || 0,
                height: screen.height || 0
            }))))
        }

        IntroduceMyself(`${btoa(localStorage.getItem('device_id') || "")}`).then((Response: any) => {
            const SK = Response.data.r.k
            localStorage.setItem("client_sk", SK)

            if (SK !== null && localStorage.getItem('device_id') !== null) {
                if (getCookie('UAT') !== null) {
                    RequestUserData(localStorage.getItem('device_id') || "", SK, getCookie("UAT") || "").then(async (Response: any) => {
                        const Decrypted = await DecryptData(Response.data.data, SK, Response.data.iv)
                        const DecryptedData = JSON.parse(Decrypted.data)

                        this.setState((OldState) => ({
                            Titlebar: {
                                // @ts-ignore
                                ...OldState.Titlebar,
                                LoggedAs: {
                                    Authenticated: true,
                                    UserInfo: {
                                        isSteamLinked: DecryptedData.isSteamLinked || false,
                                        permissions: {
                                            isDeveloper: DecryptedData.permissions.isDeveloper || false,
                                            viewDashboard: DecryptedData.permissions.viewDashboard || false,
                                        },
                                        discordProfile: {
                                            avatar: DecryptedData.userInfo.avatar,
                                            displayHexColor: DecryptedData.userInfo.displayHexColor,
                                            displayName: DecryptedData.userInfo.displayName,
                                            username: DecryptedData.userInfo.username
                                        }
                                    }
                                }
                            }
                        }));

                        if (DecryptedData.userInfo.avatar) {
                            const fac = new FastAverageColor()
                            fac.getColorAsync(DecryptedData.userInfo.avatar).then((PickedColor) => {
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

                        RequestMyProfile(localStorage.getItem('device_id') || "", SK, getCookie("UAT") || "").then(async (ProfileResponse: any) => {
                            // @ts-ignore
                            const DecryptedProfile = await DecryptData(ProfileResponse.data.data, SK, ProfileResponse.data.iv)
                            const DecryptedProfileData = JSON.parse(DecryptedProfile.data)

                            this.setState((oldState: any) => ({
                                Titlebar: oldState.Titlebar,
                                Sidebar: oldState.Sidebar,
                                MujProfil: {
                                    isLoaded: true,
                                    discord: {
                                        avatar: DecryptedProfileData.discord.avatar,
                                        displayName: DecryptedProfileData.discord.displayName,
                                        username: DecryptedProfileData.discord.username,
                                        userStatus: {
                                            status: DecryptedProfileData.discord.userStatus.status,
                                            activities: DecryptedProfileData.discord.userStatus.activities,
                                        },
                                        isOnGuild: DecryptedProfileData.discord.isOnGuild,
                                        guildMemberRoles: DecryptedProfileData.discord.guildMemberRoles,
                                        authorizedAt: DecryptedProfileData.discord.authorizedAt,
                                        leveling: {
                                            currentXp: DecryptedProfileData.discord.leveling.currentXp || 0,
                                            requiredXp: DecryptedProfileData.discord.leveling.requiredXp || 100,
                                            level: DecryptedProfileData.discord.leveling.level || 0
                                        },
                                        isUserWhitelisted: DecryptedProfileData.discord.isUserWhitelisted,
                                        isUserPartOfStaff: DecryptedProfileData.discord.isUserPartOfStaff
                                    },
                                    isSteamLinked: DecryptedProfileData.isSteamLinked,
                                    steam: {
                                        authorized: DecryptedProfileData.steam.authorized,
                                        steamId: DecryptedProfileData.steam.steamId,
                                        username: DecryptedProfileData.steam.username,
                                        profileUrl: DecryptedProfileData.steam.profileUrl,
                                        avatar: DecryptedProfileData.steam.avatar,
                                        location: DecryptedProfileData.steam.location,
                                    },
                                    zadosti: {
                                        list: DecryptedProfileData.zadosti.list
                                    },
                                    tickets: DecryptedProfileData.tickets
                                },
                                client_sk: SK
                            }), () => {
                                createRoot(this.RendererRef.current).render(<MujProfilObecne info={this.state.MujProfil} sk={SK}/>)
                            })
                        }).catch(e => {
                            if (e) {
                                // @ts-ignore
                                const root = createRoot(document.querySelector("#app-notifications") as Container)
                                root.render(<div style={{position: "relative", width: "100%", height: "100%"}}>
                                    <VypadekErrorNotification/>
                                </div>)
                            }
                        })
                    }).catch(e => {
                        if (e) {
                            // @ts-ignore
                            const root = createRoot(document.querySelector("#app-notifications") as Container)
                            console.log(e)
                            root.render(<div style={{position: "relative", width: "100%", height: "100%"}}>
                                <VypadekErrorNotification/>
                            </div>)
                        }
                    })
                } else {
                    RequestDiscordAuth(localStorage.getItem('device_id') || "", SK).then(async (Response: any) => {
                        const Decrypted = await DecryptData(Response.data.data, SK, Response.data.iv)
                        const DecryptedData = JSON.parse(Decrypted.data)

                        if (DecryptedData.url) {
                            this.setState((OldState) => ({
                                Titlebar: {
                                    // @ts-ignore
                                    ...OldState.Titlebar,
                                    AuthorizeDiscordButton: {
                                        hasLink: true,
                                        link: DecryptedData.url,
                                        isShown: true
                                    }
                                }
                            }));
                        } else {
                            this.setState((OldState) => ({
                                Titlebar: {
                                    // @ts-ignore
                                    ...OldState.Titlebar,
                                    AuthorizeDiscordButton: {
                                        hasLink: false,
                                        link: "",
                                        isShown: true
                                    }
                                }
                            }));
                        }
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
                <div className={TitlebarStyles.titleBarBackground} style={{background: "#2d1b18", position: "fixed"}}>
                    <div className={TitlebarStyles.titleBar}>
                        <div className={TitlebarStyles.titleBarContents}>
                            <div>
                                <Image
                                    src="/img/logo.png"
                                    width="70"
                                    height="70"
                                    alt="server logo"
                                />
                            </div>
                            <div className={TitlebarStyles.titleBarOptions}>
                                {/*@ts-ignore*/}
                                <TitlebarOption
                                    title="Domů"
                                    targetState={this.state.Titlebar.ClickableButtons.MenuDomuButton}
                                    icon={
                                        // @ts-ignore
                                        <md-icon className="rounded" style={{fontSize: "22px"}}>home</md-icon>
                                    }
                                    iconFilled={
                                        // @ts-ignore
                                        <md-icon className="rounded" style={{fontSize: "22px"}} filled={true}>home</md-icon>
                                    }
                                    whenClick={() => {
                                        this.setState((OldState) => ({
                                            Titlebar: {
                                                // @ts-ignore
                                                ...OldState.Titlebar,
                                                ClickableButtons: {
                                                    MenuDomuButton: true,
                                                    MenuServeryButton: false,
                                                    MenuPravidlaButton: false,
                                                    MenuBanlistButton: false,
                                                    MenuVIPButton: false,
                                                    MenuKontaktButton: false,
                                                    MenuVybaveniButton: false
                                                },
                                            },
                                        }));
                                    }}
                                >
                                </TitlebarOption>
                                <TitlebarOption
                                    title="Servery"
                                    targetState={this.state.Titlebar.ClickableButtons.MenuServeryButton}
                                    icon={
                                        // @ts-ignore
                                        <md-icon className="rounded" style={{fontSize: "22px"}}>host</md-icon>
                                    }
                                    iconFilled={
                                        // @ts-ignore
                                        <md-icon className="rounded" style={{fontSize: "22px"}} filled={true}>host</md-icon>
                                    }
                                    whenClick={() => {
                                        this.setState((OldState) => ({
                                            Titlebar: {
                                                // @ts-ignore
                                                ...OldState.Titlebar,
                                                ClickableButtons: {
                                                    MenuDomuButton: false,
                                                    MenuServeryButton: true,
                                                    MenuPravidlaButton: false,
                                                    MenuBanlistButton: false,
                                                    MenuVIPButton: false,
                                                    MenuKontaktButton: false,
                                                    MenuVybaveniButton: false
                                                },
                                            },
                                        }));
                                        console.log(this.state)
                                    }}>
                                </TitlebarOption>
                                <TitlebarOption
                                    title="Pravidla"
                                    targetState={this.state.Titlebar.ClickableButtons.MenuPravidlaButton}
                                    icon={
                                        // @ts-ignore
                                        <md-icon className="rounded" style={{fontSize: "22px"}}>developer_guide</md-icon>
                                    }
                                    iconFilled={
                                        // @ts-ignore
                                        <md-icon className="rounded" style={{fontSize: "22px"}} filled={true}>developer_guide</md-icon>
                                    }
                                    whenClick={() => {
                                        this.setState((OldState) => ({
                                            Titlebar: {
                                                // @ts-ignore
                                                ...OldState.Titlebar,
                                                ClickableButtons: {
                                                    MenuDomuButton: false,
                                                    MenuServeryButton: false,
                                                    MenuPravidlaButton: true,
                                                    MenuBanlistButton: false,
                                                    MenuVIPButton: false,
                                                    MenuKontaktButton: false,
                                                    MenuVybaveniButton: false
                                                },
                                            },
                                        }));
                                    }}>
                                </TitlebarOption>
                                <TitlebarOption
                                    title="Banlist"
                                    targetState={this.state.Titlebar.ClickableButtons.MenuBanlistButton}
                                    icon={
                                        // @ts-ignore
                                        <md-icon className="rounded" style={{fontSize: "22px"}}>contract_delete</md-icon>
                                    }
                                    iconFilled={
                                        // @ts-ignore
                                        <md-icon className="rounded" style={{fontSize: "22px"}} filled={true}>contract_delete</md-icon>
                                    }
                                    whenClick={() => {
                                        this.setState((OldState) => ({
                                            Titlebar: {
                                                // @ts-ignore
                                                ...OldState.Titlebar,
                                                ClickableButtons: {
                                                    MenuDomuButton: false,
                                                    MenuServeryButton: false,
                                                    MenuPravidlaButton: false,
                                                    MenuBanlistButton: true,
                                                    MenuVIPButton: false,
                                                    MenuKontaktButton: false,
                                                    MenuVybaveniButton: false
                                                },
                                            },
                                        }));
                                    }}>
                                </TitlebarOption>
                                <TitlebarOption
                                    title="VIP"
                                    targetState={this.state.Titlebar.ClickableButtons.MenuVIPButton}
                                    icon={
                                        // @ts-ignore
                                        <md-icon className="rounded" style={{fontSize: "22px"}}>diamond</md-icon>
                                    }
                                    iconFilled={
                                        // @ts-ignore
                                        <md-icon className="rounded" style={{fontSize: "22px"}} filled={true}>diamond</md-icon>
                                    }
                                    whenClick={() => {
                                        this.setState((OldState) => ({
                                            Titlebar: {
                                                // @ts-ignore
                                                ...OldState.Titlebar,
                                                ClickableButtons: {
                                                    MenuDomuButton: false,
                                                    MenuServeryButton: false,
                                                    MenuPravidlaButton: false,
                                                    MenuBanlistButton: false,
                                                    MenuVIPButton: true,
                                                    MenuKontaktButton: false,
                                                    MenuVybaveniButton: false
                                                },
                                            },
                                        }));
                                    }}>
                                </TitlebarOption>
                                <TitlebarOption
                                    title="Kontakt"
                                    targetState={this.state.Titlebar.ClickableButtons.MenuKontaktButton}
                                    icon={
                                        // @ts-ignore
                                        <md-icon className="rounded" style={{fontSize: "22px"}}>contacts_product</md-icon>
                                    }
                                    iconFilled={
                                        // @ts-ignore
                                        <md-icon className="rounded" style={{fontSize: "22px"}} filled={true}>contacts_product</md-icon>
                                    }
                                    whenClick={() => {
                                        this.setState((OldState) => ({
                                            Titlebar: {
                                                // @ts-ignore
                                                ...OldState.Titlebar,
                                                ClickableButtons: {
                                                    MenuDomuButton: false,
                                                    MenuServeryButton: false,
                                                    MenuPravidlaButton: false,
                                                    MenuBanlistButton: false,
                                                    MenuVIPButton: false,
                                                    MenuKontaktButton: true,
                                                    MenuVybaveniButton: false
                                                },
                                            },
                                        }));
                                    }}>
                                </TitlebarOption>
                                <TitlebarOption
                                    title="Vybavení"
                                    targetState={this.state.Titlebar.ClickableButtons.MenuVybaveniButton}
                                    icon={
                                        // @ts-ignore
                                        <md-icon className="rounded" style={{fontSize: "22px"}}>build</md-icon>
                                    }
                                    iconFilled={
                                        // @ts-ignore
                                        <md-icon className="rounded" style={{fontSize: "22px"}} filled={true}>build</md-icon>
                                    }
                                    whenClick={() => {
                                        this.setState((OldState) => ({
                                            Titlebar: {
                                                // @ts-ignore
                                                ...OldState.Titlebar,
                                                ClickableButtons: {
                                                    MenuDomuButton: false,
                                                    MenuServeryButton: false,
                                                    MenuPravidlaButton: false,
                                                    MenuBanlistButton: false,
                                                    MenuVIPButton: false,
                                                    MenuKontaktButton: false,
                                                    MenuVybaveniButton: true
                                                },
                                            },
                                        }));
                                    }}>
                                </TitlebarOption>
                            </div>
                            <div
                                className={TitlebarStyles.titleBarLoginButton}
                            >
                                {this.state.Titlebar.LoggedAs.Authenticated ?
                                    <span style={{position: "relative"}}>
                                        <Avatar
                                            id="avatar"
                                            style={{
                                                cursor: "pointer",
                                                pointerEvents: "auto"
                                            }}
                                            alt={this.state.Titlebar.LoggedAs.UserInfo.discordProfile.username}
                                            src={this.state.Titlebar.LoggedAs.UserInfo.discordProfile.avatar}
                                            onClick={(e) => {
                                                if (this.state.Titlebar.LoggedAs.MenuOpened) {
                                                    this.setState((OldState) => ({
                                                        Titlebar: {
                                                            // @ts-ignore
                                                            ...OldState.Titlebar,
                                                            LoggedAs: {
                                                                // @ts-ignore
                                                                ...OldState.Titlebar.LoggedAs,
                                                                MenuOpened: false
                                                            }
                                                        }
                                                    }))
                                                } else {
                                                    this.setState((OldState) => ({
                                                        Titlebar: {
                                                            // @ts-ignore
                                                            ...OldState.Titlebar,
                                                            LoggedAs: {
                                                                // @ts-ignore
                                                                ...OldState.Titlebar.LoggedAs,
                                                                MenuOpened: true
                                                            }
                                                        }
                                                    }))
                                                }
                                            }}
                                        ></Avatar>
                                        {/*@ts-ignore*/}
                                        <md-menu ref={this.MenuRef} open={this.state.Titlebar.LoggedAs.MenuOpened}
                                                 anchor="avatar" x-offset="-180" style={{
                                            "--md-menu-container-color": "#2d1b18",
                                            "--md-menu-container-shape": "20px"
                                        }}>
                                            {/*@ts-ignore*/}
                                            <md-menu-item disabled={true} style={{opacity: "1"}}>
                                                <div style={{
                                                    padding: "10px",
                                                    display: "flex",
                                                    flexDirection: "row",
                                                    flexWrap: "nowrap",
                                                    alignItems: "center",
                                                    gap: "15px",
                                                    border: "1px solid " + this.state.Titlebar.LoggedAs.MenuUserColor,
                                                    background: this.state.Titlebar.LoggedAs.MenuUserColor + "80",
                                                    borderRadius: "16px"
                                                }}>
                                                    <div style={{
                                                        display: "flex",
                                                        flexDirection: "column",
                                                        gap: "0px",
                                                        alignItems: "flex-start",
                                                        justifyContent: "center"
                                                    }}>
                                                        <h1 style={{
                                                            color: "white",
                                                            fontSize: "16px",
                                                            fontFamily: InterFont.style.fontFamily
                                                        }}>{this.state.Titlebar.LoggedAs.UserInfo.discordProfile.displayName}</h1>
                                                        <p style={{
                                                            color: "#ffffff80",
                                                            fontSize: "12px",
                                                            fontFamily: InterFont.style.fontFamily
                                                        }}>@{this.state.Titlebar.LoggedAs.UserInfo.discordProfile.username}</p>
                                                    </div>
                                                    <Avatar
                                                        alt={this.state.Titlebar.LoggedAs.UserInfo.discordProfile.username}
                                                        src={this.state.Titlebar.LoggedAs.UserInfo.discordProfile.avatar}>
                                                    </Avatar>
                                                </div>
                                                {/*@ts-ignore*/}
                                            </md-menu-item>
                                            {/*@ts-ignore*/}
                                            <md-menu-item onClick={this.viewUserProfile}
                                                          style={{
                                                              fontFamily: InterFont.style.fontFamily,
                                                              "--md-menu-item-hover-state-layer-color": "#fcdbd6",
                                                              "--md-menu-item-hover-state-layer-opacity": "0.12"
                                                          }}>
                                                <div style={{display: "flex", flexDirection: "row", gap: "15px"}}>
                                                    {/*@ts-ignore*/}
                                                    <md-icon style={{color: "#fcdbd6"}}>account_circle</md-icon>
                                                    <p style={{
                                                        color: "#fcdbd6",
                                                        fontFamily: InterFont.style.fontFamily
                                                    }}>Můj Profil</p>
                                                </div>
                                                {/*@ts-ignore*/}
                                            </md-menu-item>
                                            {/*@ts-ignore*/}
                                            <md-menu-item onClick={this.goToDashboard}
                                                          style={{
                                                              fontFamily: InterFont.style.fontFamily,
                                                              "--md-menu-item-hover-state-layer-color": "#fcdbd6",
                                                              "--md-menu-item-hover-state-layer-opacity": "0.12"
                                                          }}>
                                                <div style={{display: "flex", flexDirection: "row", gap: "15px"}}>
                                                    {/*@ts-ignore*/}
                                                    <md-icon style={{color: "#fcdbd6"}}>dashboard</md-icon>
                                                    <p style={{
                                                        color: "#fcdbd6",
                                                        fontFamily: InterFont.style.fontFamily
                                                    }}>Dashboard</p>
                                                </div>
                                                {/*@ts-ignore*/}
                                            </md-menu-item>
                                            {/*@ts-ignore*/}
                                        </md-menu>
                                    </span>
                                    :
                                    // @ts-ignore
                                    <md-filled-button
                                        href={this.state.Titlebar.AuthorizeDiscordButton.hasLink ? this.state.Titlebar.AuthorizeDiscordButton.link : ""}
                                        style={{
                                            padding: "10px",
                                            "--md-filled-button-container-color": "#ffb4a8",
                                            "--md-filled-button-disabled-container-color": "#fcdbd6",
                                            "--md-filled-button-disabled-label-text-color": "#fcdbd6",
                                            "--md-filled-button-focus-label-text-color": "#680200",
                                            "--md-filled-button-label-text-color": "#680200",
                                            "--md-filled-button-label-text-font": InterFont.style.fontFamily,
                                            "--md-filled-button-hover-label-text-color": "#680200",
                                            "--md-filled-button-hover-state-layer-color": "#680200",
                                            "--md-filled-button-pressed-label-text-color": "#680200",
                                            "--md-filled-button-leading-space": "10px",
                                            fontWeight: "400",
                                            opacity: !this.state.Titlebar.AuthorizeDiscordButton.isShown ? 0 : 1,
                                            pointerEvents: !this.state.Titlebar.AuthorizeDiscordButton.isShown ? "none" : "auto"
                                        }}>
                                        <svg
                                            // @ts-ignore
                                            slot="icon"
                                            xmlns="http://www.w3.org/2000/svg"
                                            version="1.0"
                                            width="18px"
                                            height="18px"
                                            viewBox="0 0 512.000000 512.000000"
                                            preserveAspectRatio="xMidYMid meet"
                                        >
                                            <g
                                                transform="translate(0.000000,512.000000) scale(0.100000,-0.100000)"
                                                fill="#680200"
                                                stroke="none"
                                            >
                                                <path
                                                    d="M1846 4059 c-387 -34 -756 -245 -1004 -574 -209 -278 -440 -1062 -469 -1591 -18 -333 155 -566 536 -720 171 -69 383 -115 531 -114 l55 1 105 130 c58 72 111 139 118 149 11 16 5 20 -65 45 -180 63 -358 172 -478 291 -42 42 -75 78 -72 80 2 2 44 -14 93 -37 186 -86 485 -191 710 -249 495 -128 939 -133 1369 -15 209 57 436 155 638 275 47 27 89 50 94 50 15 0 -114 -124 -189 -180 -89 -67 -258 -155 -375 -196 -46 -16 -83 -32 -83 -36 0 -4 46 -64 103 -134 56 -69 107 -133 114 -142 10 -12 30 -14 115 -9 321 18 696 164 866 337 156 158 212 343 183 600 -65 563 -264 1193 -462 1460 -228 309 -549 504 -929 565 -142 22 -171 20 -204 -14 l-27 -28 48 -13 c169 -46 487 -183 646 -279 82 -50 227 -151 216 -151 -4 0 -42 16 -85 36 -318 146 -660 243 -1019 291 -165 21 -619 24 -775 5 -358 -45 -698 -135 -973 -258 -144 -64 -135 -61 -118 -40 26 31 222 156 330 210 58 30 158 74 221 99 112 45 346 117 378 117 12 0 10 5 -8 25 -13 14 -28 24 -34 24 -6 -1 -51 -5 -100 -10z m99 -1325 c157 -40 265 -159 295 -321 46 -258 -195 -505 -443 -453 -242 50 -378 307 -288 542 50 130 207 242 346 247 17 1 58 -6 90 -15z m1441 -23 c89 -41 147 -99 192 -189 35 -72 37 -81 37 -171 -1 -120 -25 -188 -96 -265 -60 -66 -117 -101 -200 -122 -253 -65 -507 183 -460 448 21 119 86 218 182 275 116 69 231 77 345 24z"/>
                                            </g>
                                        </svg>
                                        Přihlásit se
                                        {/*@ts-ignore*/}
                                    </md-filled-button>}
                            </div>
                        </div>
                    </div>
                </div>
                <div ref={this.ContainerRef}
                     style={{
                         background: "#2d1b18",
                         width: "100%",
                         position: "fixed",
                         top: "75px",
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
                                            SidebarZadostiButton: false,
                                            SidebarStatistikyButton: false,
                                            SidebarTicketyButton: false,
                                        }
                                    }
                                }));
                                this.requestRenderObecne(this.state.client_sk)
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
                                            SidebarZadostiButton: false,
                                            SidebarStatistikyButton: false,
                                            SidebarTicketyButton: false,
                                        }
                                    }
                                }));
                                this.requestRenderDiscord(this.state.client_sk)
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
                            {this.state.MujProfil.isSteamLinked ? (
                                <div>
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
                                                    SidebarZadostiButton: false,
                                                    SidebarStatistikyButton: false,
                                                    SidebarTicketyButton: false,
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
                                </div>
                            ) : ""}
                            {this.state.MujProfil.discord.isUserWhitelisted ? (
                                <div>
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
                                                    SidebarZadostiButton: false,
                                                    SidebarStatistikyButton: false,
                                                    SidebarTicketyButton: false,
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
                                </div>
                            ) : ""}
                            {/*@ts-ignore*/}
                            <md-list-item type="button" style={{
                                "--md-list-item-label-text-color": "#fcdbd6",
                                "--md-list-item-label-text-font": InterFont.style.fontFamily,
                                "borderRadius": "28px",
                                "--md-sys-color-on-surface": "#fcdbd6",
                                background: this.state.Sidebar.ClickableButtons.SidebarZadostiButton ? "#44302c" : "transparent",
                                pointerEvents: this.state.Sidebar.ClickableButtons.SidebarZadostiButton ? "none" : "auto"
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
                                <md-icon slot="start" filled={this.state.Sidebar.ClickableButtons.SidebarZadostiButton}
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
                                background: this.state.Sidebar.ClickableButtons.SidebarStatistikyButton ? "#44302c" : "transparent",
                                pointerEvents: this.state.Sidebar.ClickableButtons.SidebarStatistikyButton ? "none" : "auto"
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
                                <md-icon slot="start" filled={this.state.Sidebar.ClickableButtons.SidebarStatistikyButton}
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
                                background: this.state.Sidebar.ClickableButtons.SidebarTicketyButton ? "#44302c" : "transparent",
                                pointerEvents: this.state.Sidebar.ClickableButtons.SidebarTicketyButton ? "none" : "auto"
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
                                <md-icon slot="start" filled={this.state.Sidebar.ClickableButtons.SidebarTicketyButton}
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
                    }} ref={this.RendererRef}>
                    </div>
                </div>
                <div id="app-notifications"
                     style={{position: "fixed", left: "20px", bottom: "20px", width: "450px"}}></div>
            </div>
        );
    }
}
