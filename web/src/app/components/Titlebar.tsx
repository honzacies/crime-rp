import React, {createRef, RefObject} from "react";
import styles from "./css/Titlebar.module.css";
import Image from "next/image";
import {Avatar} from "@mui/material";

import {FastAverageColor} from "fast-average-color";
import "@material/web/list/list-item.js";
import "@material/web/menu/menu.js";
import "@material/web/menu/menu-item.js";
import "@material/web/button/outlined-button.js";
import "@material/web/icon/icon.js";
import "@material/web/button/filled-button.js";
import {grey} from "@mui/material/colors";
import {InterFont} from "@/app/utils/InterFont";
import TitlebarOption from "@/app/components/TitlebarOption";

interface TitlebarProps {
    MainAppState: {
        ClickableButtons: {
            MenuAuthorizeDiscordButton: boolean;
            MenuDomuButton: boolean;
            MenuServeryButton: boolean;
            MenuPravidlaButton: boolean;
            MenuBanlistButton: boolean;
            MenuVIPButton: boolean;
            MenuKontaktButton: boolean;
            MenuVybaveniButton: boolean
        },
        AuthorizeDiscordButton: {
            hasLink: boolean,
            link: string,
            isShown: boolean
        },
        LoggedAs: {
            logged: boolean
        }
    }
}

interface TitlebarMainAppState {
    ClickableButtons: {
        MenuAuthorizeDiscordButton: boolean;
        MenuDomuButton: boolean;
        MenuServeryButton: boolean;
        MenuPravidlaButton: boolean;
        MenuBanlistButton: boolean;
        MenuVIPButton: boolean;
        MenuKontaktButton: boolean;
        MenuVybaveniButton: boolean
    },
    AuthorizeDiscordButton: {
        hasLink: boolean,
        link: string,
        isShown: boolean
    },
    LoggedAs: {
        logged: boolean
    }
}


interface UserLoggedInProps {
    userInfo: {
        avatar: string;
        displayName: string;
        username: string;
        displayHexColor: string;
    };
    permissions: {
        isDeveloper: boolean;
    };
    isSteamLinked: boolean;
}

interface BasicMenuState {
    open: boolean;
    anchorEl: HTMLElement | null;
    color: string;
    steamUrl: string | undefined;
}

export class UserLoggedIn extends React.Component {
    public json: UserLoggedInProps;
    public state: BasicMenuState;

    constructor(props: any) {
        super(props);

        this.json = props.json as UserLoggedInProps;

        this.state = {
            anchorEl: null,
            color: "transparent",
            steamUrl: undefined,
            open: false
        };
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

    componentDidMount(): void {
        if (this.json.userInfo.avatar) {
            const fac = new FastAverageColor()
            fac.getColorAsync(this.json.userInfo.avatar).then((color) => {
                this.setState({color: color.hex})
            })
        }
    }

    render() {
        const MenuRef: any = createRef()

        const onAvatarClick = () => {
            MenuRef.current.show()
        }

        return (
            <span style={{position: "relative"}}>
                    <Avatar
                        id="avatar"
                        style={{cursor: "pointer", pointerEvents: this.state.open ? "none" : "auto"}}
                        alt={this.json.userInfo.username}
                        src={this.json.userInfo.avatar}
                        onClick={onAvatarClick}
                    ></Avatar>
                {/*@ts-ignore*/}
                <md-menu ref={MenuRef} anchor="avatar" x-offset="-180" style={{"--md-menu-container-color": grey[900]}}>
                        {/*@ts-ignore*/}
                    <md-menu-item disabled={true} style={{opacity: "1"}}>
                            <div style={{
                                padding: "10px",
                                display: "flex",
                                flexDirection: "row",
                                flexWrap: "nowrap",
                                alignItems: "center",
                                gap: "15px",
                                border: "1px solid " + this.state.color,
                                background: this.state.color + "80",
                                borderRadius: "16px"
                            }}>
                                <div>
                                    <h1 style={{
                                        color: "white",
                                        fontSize: "20px",
                                        fontFamily: InterFont.style.fontFamily
                                    }}>{this.json.userInfo.displayName}</h1>
                                    <p style={{
                                        color: "#ffffff80",
                                        fontSize: "12px",
                                        fontFamily: InterFont.style.fontFamily
                                    }}>@{this.json.userInfo.username}</p>
                                </div>
                                <Avatar alt={this.json.userInfo.username}
                                        src={this.json.userInfo.avatar}>
                                </Avatar>
                            </div>
                        {/*@ts-ignore*/}
                        </md-menu-item>
                    {/*@ts-ignore*/}
                    <md-menu-item onClick={this.viewUserProfile}>
                            <div style={{display: "flex", flexDirection: "row", gap: "15px"}}>
                                {/*@ts-ignore*/}
                                <md-icon style={{color: "white"}}>account_circle</md-icon>
                                <p style={{color: "white", fontFamily: InterFont.style.fontFamily}}>Můj Profil</p>
                            </div>
                        {/*@ts-ignore*/}
                        </md-menu-item>
                    {/*@ts-ignore*/}
                    <md-menu-item onClick={this.viewUserProfile}
                                  style={{fontFamily: InterFont.style.fontFamily}}>
                            <div style={{display: "flex", flexDirection: "row", gap: "15px"}}>
                                {/*@ts-ignore*/}
                                <md-icon style={{color: "white"}}>dashboard</md-icon>
                                <p style={{color: "white", fontFamily: InterFont.style.fontFamily}}>Dashboard</p>
                            </div>
                        {/*@ts-ignore*/}
                        </md-menu-item>
                    {/*@ts-ignore*/}
                    </md-menu>
                </span>
        );
    }
}
