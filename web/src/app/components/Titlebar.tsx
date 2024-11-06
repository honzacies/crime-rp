import React, {createRef, RefObject} from "react";
import styles from "./css/Titlebar.module.css";
import Image from "next/image";
import {Avatar, Button, IconButton, ListItemIcon, Menu, MenuItem, MenuProps, Typography,} from "@mui/material";

import {Inter} from "next/font/google";
import {AccountCircle, Dashboard, Logout, People} from "@mui/icons-material";
import axios from "axios";
import getCookie from "../utils/CookieManager";
import {createRoot} from "react-dom/client";
import {styled} from "@mui/material/styles";
import {FastAverageColor} from "fast-average-color";

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

interface TitlebarOptionProps {
  title: string;
}

interface TitlebarState {
  titlebarStats: {
    serverStatus: "online" | "offline";
    serverConnected: number;
    serverTotal: number;
  };
  discordAuthorizeLink: string;
}

interface TitlebarOptionState {
  active: boolean;
}

export default class Titlebar extends React.Component {
  public state: TitlebarState;
  public discordButtonRef: RefObject<HTMLDivElement> | undefined;

  constructor(props: any) {
    super(props);

    this.state = {
      titlebarStats: {
        serverStatus: "online",
        serverConnected: 0,
        serverTotal: 0,
      },
      discordAuthorizeLink: "",
    };

    this.discordButtonRef = createRef();
  }
  componentDidMount(): void {
    if (
      getCookie("UAT") !== null &&
      getCookie("UAT") !== "null" &&
      getCookie("UAT")?.trim() !== ""
    ) {
      axios
        .get("/api/RequestUserData", {
          headers: { Authorization: getCookie("UAT") },
        })
        .then((Response) => {
          if (Response.status === 401) {
            axios
              .get("/api/RequestDiscordAuth")
              .then((Response) => {
                this.setState({ discordAuthorizeLink: Response.data.url });
              })
              .catch((e) => {
                if (e) {
                  const button = this.discordButtonRef as any;

                  if (button !== null) {
                    button.current.style.display = "none";
                  }
                }
              });
          } else {
            if (Response.status === 200) {
              if (this.discordButtonRef) {
                const ref = this.discordButtonRef.current as any;
                const root = createRoot(ref);
                const ResponseData = Response.data as any;
                // @ts-ignore
                root.render(<UserLoggedIn json={ResponseData} />);
              }
            }
          }
        })
        .catch((e) => {
          if (e) {
            const button = this.discordButtonRef as any;

            if (button !== null) {
              button.current.style.display = "none";
            }
          }
        });
    } else {
      axios
        .get("/api/RequestDiscordAuth")
        .then((Response) => {
          this.setState({ discordAuthorizeLink: Response.data.url });
        })
        .catch((e) => {
          if (e) {
            const button = this.discordButtonRef as any;

            if (button !== null) {
              button.current.style.display = "none";
            }
          }
        });
    }
  }

  render() {
    return (
      <div className={styles.titleBarBackground}>
        <div className={styles.topLineBackground}>
          <div className={styles.topLine}>
            <div className={styles.topLineServerStatus}>
              <div style={{ display: "flex", gap: "10px" }}>
                <div
                  style={{
                    display: "flex",
                    gap: "10px",
                    alignItems: "center",
                  }}
                >
                  <div
                    style={{
                      height: "15px",
                      width: "15px",
                      borderRadius: "15px",
                      background:
                        this.state.titlebarStats.serverStatus === "online"
                          ? "#17ff00"
                          : "#ff0000",
                    }}
                  />
                  <p style={{ fontSize: "14px" }}>
                    Server je {this.state.titlebarStats.serverStatus}
                  </p>
                </div>
                <div
                  style={{
                    display: "flex",
                    gap: "5px",
                    alignItems: "center",
                  }}
                >
                  <People fontSize="small" />
                  <p style={{ fontSize: "14px" }}>
                    {this.state.titlebarStats.serverConnected} /{" "}
                    {this.state.titlebarStats.serverTotal}
                  </p>
                </div>
              </div>
              <div
                style={{ display: "flex", gap: "10px", alignItems: "center" }}
              >
                <div style={{ display: "flex", gap: "5px" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    version="1.0"
                    width="20px"
                    height="20px"
                    viewBox="0 0 512.000000 512.000000"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    <g
                      transform="translate(0.000000,512.000000) scale(0.100000,-0.100000)"
                      fill="white"
                      stroke="none"
                    >
                      <path d="M1220 5105 c-628 -87 -1121 -584 -1206 -1215 -20 -155 -20 -2505 0 -2660 42 -312 180 -592 402 -814 221 -221 502 -360 814 -402 155 -20 2505 -20 2660 0 636 86 1130 580 1216 1216 20 155 20 2505 0 2660 -86 636 -580 1130 -1216 1216 -148 19 -2526 19 -2670 -1z m2562 -445 c244 -23 445 -118 609 -287 160 -165 246 -354 269 -591 13 -144 13 -2300 0 -2444 -23 -237 -109 -426 -269 -591 -164 -169 -365 -264 -609 -287 -144 -13 -2300 -13 -2444 0 -244 23 -445 118 -609 287 -160 165 -246 354 -269 591 -13 144 -13 2300 0 2444 23 244 118 445 287 609 159 155 356 247 573 268 127 12 2333 13 2462 1z" />
                      <path d="M3813 4239 c-75 -29 -144 -95 -178 -171 -97 -212 50 -453 284 -466 113 -6 228 51 290 145 41 61 55 113 54 196 -2 222 -238 378 -450 296z" />
                      <path d="M2380 3865 c-290 -41 -542 -167 -750 -375 -224 -223 -348 -488 -381 -813 -33 -311 66 -658 260 -912 58 -77 179 -198 256 -256 254 -194 601 -293 913 -260 324 33 589 157 812 381 224 223 348 488 381 812 27 257 -35 543 -168 773 -268 466 -793 724 -1323 650z m380 -465 c311 -75 565 -329 640 -640 27 -116 27 -284 0 -400 -59 -248 -233 -463 -463 -575 -126 -61 -233 -85 -377 -85 -144 0 -251 24 -377 85 -230 112 -404 327 -463 575 -27 116 -27 284 0 400 74 308 327 564 635 639 112 28 291 28 405 1z" />
                    </g>
                  </svg>
                  <p style={{ fontSize: "14px", margin: "auto 0" }}>
                    Instagram
                  </p>
                </div>
                <div style={{ display: "flex", gap: "5px" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    version="1.0"
                    width="20px"
                    height="20px"
                    viewBox="0 0 512.000000 512.000000"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    <g
                      transform="translate(0.000000,512.000000) scale(0.100000,-0.100000)"
                      fill="white"
                      stroke="none"
                    >
                      <path d="M2678 3308 c-5 -2042 1 -1880 -84 -2053 -75 -153 -188 -266 -339 -341 -127 -62 -196 -78 -340 -78 -140 0 -211 16 -330 74 -151 75 -273 196 -345 345 -58 121 -74 190 -74 330 -1 145 15 212 81 345 39 80 60 109 137 185 99 99 190 154 321 195 96 30 255 37 355 16 41 -9 81 -16 88 -16 9 0 12 91 12 419 l0 420 -47 8 c-27 4 -120 7 -208 7 -257 -1 -460 -47 -682 -154 -878 -422 -1176 -1491 -641 -2298 93 -140 293 -341 428 -431 418 -277 921 -349 1400 -199 429 134 812 485 985 901 44 108 78 227 101 352 16 92 17 178 15 1103 -2 551 0 1002 4 1002 4 0 24 -13 44 -29 112 -89 340 -210 513 -275 195 -72 471 -126 648 -126 l90 0 -2 413 -3 412 -97 6 c-306 20 -585 148 -814 374 -224 220 -355 502 -380 818 l-7 87 -412 0 -413 0 -4 -1812z" />
                    </g>
                  </svg>
                  <p style={{ fontSize: "14px", margin: "auto 0" }}>TikTok</p>
                </div>
                <div style={{ display: "flex", gap: "5px" }}>
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    version="1.0"
                    width="20px"
                    height="20px"
                    viewBox="0 0 512.000000 512.000000"
                    preserveAspectRatio="xMidYMid meet"
                  >
                    <g
                      transform="translate(0.000000,512.000000) scale(0.100000,-0.100000)"
                      fill="white"
                      stroke="none"
                    >
                      <path d="M1846 4059 c-387 -34 -756 -245 -1004 -574 -209 -278 -440 -1062 -469 -1591 -18 -333 155 -566 536 -720 171 -69 383 -115 531 -114 l55 1 105 130 c58 72 111 139 118 149 11 16 5 20 -65 45 -180 63 -358 172 -478 291 -42 42 -75 78 -72 80 2 2 44 -14 93 -37 186 -86 485 -191 710 -249 495 -128 939 -133 1369 -15 209 57 436 155 638 275 47 27 89 50 94 50 15 0 -114 -124 -189 -180 -89 -67 -258 -155 -375 -196 -46 -16 -83 -32 -83 -36 0 -4 46 -64 103 -134 56 -69 107 -133 114 -142 10 -12 30 -14 115 -9 321 18 696 164 866 337 156 158 212 343 183 600 -65 563 -264 1193 -462 1460 -228 309 -549 504 -929 565 -142 22 -171 20 -204 -14 l-27 -28 48 -13 c169 -46 487 -183 646 -279 82 -50 227 -151 216 -151 -4 0 -42 16 -85 36 -318 146 -660 243 -1019 291 -165 21 -619 24 -775 5 -358 -45 -698 -135 -973 -258 -144 -64 -135 -61 -118 -40 26 31 222 156 330 210 58 30 158 74 221 99 112 45 346 117 378 117 12 0 10 5 -8 25 -13 14 -28 24 -34 24 -6 -1 -51 -5 -100 -10z m99 -1325 c157 -40 265 -159 295 -321 46 -258 -195 -505 -443 -453 -242 50 -378 307 -288 542 50 130 207 242 346 247 17 1 58 -6 90 -15z m1441 -23 c89 -41 147 -99 192 -189 35 -72 37 -81 37 -171 -1 -120 -25 -188 -96 -265 -60 -66 -117 -101 -200 -122 -253 -65 -507 183 -460 448 21 119 86 218 182 275 116 69 231 77 345 24z" />
                    </g>
                  </svg>
                  <p style={{ fontSize: "14px" }}>Discord</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className={styles.titleBar}>
          <div className={styles.titleBarContents}>
            <div>
              <Image
                src="/img/logo.png"
                width="70"
                height="70"
                alt="server logo"
              />
            </div>
            <div className={styles.titleBarOptions}>
              <TitlebarOption title="Domů"></TitlebarOption>
              <TitlebarOption title="Servery"></TitlebarOption>
              <TitlebarOption title="Pravidla"></TitlebarOption>
              <TitlebarOption title="Banlist"></TitlebarOption>
              <TitlebarOption title="VIP"></TitlebarOption>
              <TitlebarOption title="Kontakt"></TitlebarOption>
              <TitlebarOption title="Vybavení"></TitlebarOption>
            </div>
            <div
              className={styles.titleBarLoginButton}
              ref={this.discordButtonRef}
            >
              <Button
                href={this.state.discordAuthorizeLink}
                variant="contained"
                sx={{
                  background:
                    "linear-gradient(360deg, #d4180b 0%, #700808 100%)",
                  textTransform: "none",
                  color: "#ffffff",
                  display: "flex",
                  gap: "5px",
                }}
                className={inter.className}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  version="1.0"
                  width="30px"
                  height="30px"
                  viewBox="0 0 512.000000 512.000000"
                  preserveAspectRatio="xMidYMid meet"
                >
                  <g
                    transform="translate(0.000000,512.000000) scale(0.100000,-0.100000)"
                    fill="white"
                    stroke="none"
                  >
                    <path d="M1846 4059 c-387 -34 -756 -245 -1004 -574 -209 -278 -440 -1062 -469 -1591 -18 -333 155 -566 536 -720 171 -69 383 -115 531 -114 l55 1 105 130 c58 72 111 139 118 149 11 16 5 20 -65 45 -180 63 -358 172 -478 291 -42 42 -75 78 -72 80 2 2 44 -14 93 -37 186 -86 485 -191 710 -249 495 -128 939 -133 1369 -15 209 57 436 155 638 275 47 27 89 50 94 50 15 0 -114 -124 -189 -180 -89 -67 -258 -155 -375 -196 -46 -16 -83 -32 -83 -36 0 -4 46 -64 103 -134 56 -69 107 -133 114 -142 10 -12 30 -14 115 -9 321 18 696 164 866 337 156 158 212 343 183 600 -65 563 -264 1193 -462 1460 -228 309 -549 504 -929 565 -142 22 -171 20 -204 -14 l-27 -28 48 -13 c169 -46 487 -183 646 -279 82 -50 227 -151 216 -151 -4 0 -42 16 -85 36 -318 146 -660 243 -1019 291 -165 21 -619 24 -775 5 -358 -45 -698 -135 -973 -258 -144 -64 -135 -61 -118 -40 26 31 222 156 330 210 58 30 158 74 221 99 112 45 346 117 378 117 12 0 10 5 -8 25 -13 14 -28 24 -34 24 -6 -1 -51 -5 -100 -10z m99 -1325 c157 -40 265 -159 295 -321 46 -258 -195 -505 -443 -453 -242 50 -378 307 -288 542 50 130 207 242 346 247 17 1 58 -6 90 -15z m1441 -23 c89 -41 147 -99 192 -189 35 -72 37 -81 37 -171 -1 -120 -25 -188 -96 -265 -60 -66 -117 -101 -200 -122 -253 -65 -507 183 -460 448 21 119 86 218 182 275 116 69 231 77 345 24z" />
                  </g>
                </svg>
                <p>Přihlásit se</p>
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }
}

export class TitlebarOption extends React.Component<
  TitlebarOptionProps,
  TitlebarOptionState
> {
  constructor(props: TitlebarOptionProps) {
    super(props);

    this.state = {
      active: false,
    };
  }

  render() {
    return (
      <Button
        variant="outlined"
        sx={{
          borderTop: "0px !important",
          borderLeft: "0px !important",
          borderRight: "0px !important",
          borderRadius: "0px",
          color: this.state.active ? "white" : "#ffffff80",
          borderColor: this.state.active
            ? "#d4180b !important"
            : "transparent !important",
          textTransform: "none",
          "&:hover": {
            color: "white",
            background: "transparent",
            borderColor: "white !important",
            cursor: this.state.active ? "default" : "pointer",
          },
          pointerEvents: this.state.active ? "none" : "default",
        }}
        style={{ height: "100%", position: "relative" }}
        onClick={() => {
          this.setState({ active: !this.state.active });
        }}
        className={inter.className}
      >
        {this.props.title}
      </Button>
    );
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
  anchorEl: HTMLElement | null;
  color: string;
  steamUrl: string | undefined;
}

const StyledMenu = styled((props: MenuProps) => (
  <Menu
    elevation={0}
    anchorOrigin={{
      vertical: "bottom",
      horizontal: "right",
    }}
    transformOrigin={{
      vertical: "top",
      horizontal: "right",
    }}
    {...props}
  />
))(() => ({
  "& .MuiPaper-root": {
    marginTop: "10px",
    borderRadius: 6,
    minWidth: 180,
    color: "white",
    backgroundColor: "#0d0d0d",
    border: "1px solid #1d1d1d",
    boxShadow:
      "rgb(255, 255, 255) 0px 0px 0px 0px, rgba(0, 0, 0, 0.05) 0px 0px 0px 1px, rgba(0, 0, 0, 0.1) 0px 10px 15px -3px, rgba(0, 0, 0, 0.05) 0px 4px 6px -2px",
  },
}));

export class UserLoggedIn extends React.Component {
  public json: UserLoggedInProps;
  public state: BasicMenuState;

  constructor(props: any) {
    super(props);

    this.json = props.json as UserLoggedInProps;

    this.state = {
      anchorEl: null,
      color: "transparent",
      steamUrl: undefined
    };
  }

  handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    this.setState({ anchorEl: event.currentTarget });
  };

  handleClose = () => {
    this.setState({ anchorEl: null });
  };

  connectSteam = () => {
    if(this.state.steamUrl) {
      document.location.href = this.state.steamUrl
    }
  }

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
    if(this.json.userInfo.avatar) {
      const fac = new FastAverageColor()
      fac.getColorAsync(this.json.userInfo.avatar).then((color) => {
        this.setState({ color: color.hex })
      })
    }

    if(!this.json.isSteamLinked) {
      axios.get("/api/RequestSteamAuth", { headers: { Authorization: getCookie("UAT") } }).then((Response) => {
        this.setState({ steamUrl: Response.data.url })
      }).catch((e) => {
        if(e) return
      })
    }
  }

  render() {
    return (
      <div>
        <Avatar
          style={{ cursor: "pointer" }}
          onClick={this.handleClick}
          alt={this.json.userInfo.username}
          src={this.json.userInfo.avatar}
        ></Avatar>
        <StyledMenu
          anchorEl={this.state.anchorEl}
          open={Boolean(this.state.anchorEl)}
          onClose={this.handleClose}
        >
          <div
            style={{
              width: "250px",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              paddingBottom: "10px",
            }}
          >
            <div
              className={inter.className}
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "10px",
                alignItems: "center",
                padding: "10px",
                borderRadius: "3px",
                width: "232px",
                background: this.state.color + "80",
                border: "1px solid " + this.state.color,
                boxShadow: "0 0 179px 10px " + this.state.color
              }}
            >
              <Avatar
                alt={this.json.userInfo.username}
                src={this.json.userInfo.avatar}
              ></Avatar>
              <div style={{ width: "100%", overflow: "hidden" }}>
                <h1 style={{ fontSize: "20px", margin: "0" }}>
                  {this.json.userInfo.displayName}
                </h1>
                <p style={{ fontSize: "12px", margin: "0", color: "#ffffff80" }}>
                  @{this.json.userInfo.username}
                </p>
              </div>
              <div style={{ display: "flex", flexDirection: "row", alignItems: "center", justifyContent: "center" }}>
                <IconButton onClick={this.logOut} sx={{ "&:hover" : { backgroundColor: "#ffffff40" } }}>
                  <Logout style={{ color: "white" }}></Logout>
                </IconButton>
              </div>
            </div>
          </div>
          {this.state.steamUrl ? <MenuItem onClick={this.connectSteam}>
            <ListItemIcon>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                version="1.0"
                width="25"
                height="25"
                viewBox="0 0 512.000000 512.000000"
                preserveAspectRatio="xMidYMid meet"
                >
                <g
                  transform="translate(0.000000,512.000000) scale(0.100000,-0.100000)"
                  fill="white"
                  stroke="none"
                >
                  <path d="M2375 5054 c-16 -2 -73 -9 -125 -15 -435 -49 -869 -231 -1240 -518 -110 -85 -327 -302 -412 -412 -277 -357 -445 -752 -515 -1206 -23 -150 -23 -536 0 -686 112 -727 493 -1334 1087 -1732 330 -221 669 -348 1085 -407 135 -19 503 -16 650 5 373 55 731 192 1035 395 617 413 996 1025 1102 1777 17 119 16 493 -1 615 -88 635 -394 1199 -866 1597 -357 302 -802 502 -1265 568 -108 16 -467 29 -535 19z m1278 -1058 c381 -113 637 -448 637 -835 0 -335 -182 -626 -485 -775 -119 -59 -197 -82 -321 -94 l-79 -8 -405 -293 c-223 -161 -411 -299 -418 -305 -7 -7 -20 -44 -27 -82 -38 -182 -176 -359 -346 -443 -358 -176 -780 -5 -914 370 l-26 74 -216 85 c-118 46 -217 89 -219 94 -2 6 -3 192 -2 412 l3 402 374 -149 c342 -137 375 -149 395 -136 58 39 172 69 276 74 l105 6 270 383 270 384 7 71 c38 363 286 664 631 764 100 29 148 34 277 30 97 -2 144 -9 213 -29z" />
                  <path d="M3253 3722 c-209 -62 -375 -237 -419 -441 -42 -199 13 -378 161 -527 86 -87 161 -131 270 -159 77 -20 221 -19 299 1 188 48 350 203 409 389 31 98 31 252 0 350 -53 167 -198 316 -366 375 -88 31 -267 37 -354 12z m299 -240 c62 -27 143 -104 176 -167 24 -45 27 -61 27 -155 0 -94 -3 -110 -27 -155 -32 -62 -113 -139 -176 -168 -72 -33 -207 -31 -282 4 -246 115 -276 452 -55 605 29 19 72 42 96 50 62 20 181 13 241 -14z" />
                  <path d="M1831 2211 c-10 -7 -8 -10 10 -16 13 -4 73 -28 133 -53 127 -53 194 -110 242 -207 26 -54 29 -70 29 -160 0 -90 -3 -106 -29 -160 -75 -151 -234 -237 -399 -214 -30 4 -112 30 -183 58 -72 28 -133 51 -137 51 -14 0 16 -44 66 -97 99 -105 209 -153 351 -153 144 0 251 46 350 149 252 266 126 703 -231 796 -63 16 -180 20 -202 6z" />
                </g>
              </svg>
            </ListItemIcon>
            <Typography
              className={inter.className}
              variant="inherit"
              noWrap={true}
            >
              Připojit Steam
            </Typography>
          </MenuItem> : ""}
          <MenuItem onClick={this.viewUserProfile}>
            <ListItemIcon>
              <AccountCircle sx={{ color: "white" }}></AccountCircle>
            </ListItemIcon>
            <Typography
              className={inter.className}
              variant="inherit"
              noWrap={true}
            >
              Můj profil
            </Typography>
          </MenuItem>
          {this.json.permissions.isDeveloper ? <MenuItem onClick={this.goToDashboard}>
            <ListItemIcon>
              <Dashboard sx={{ color: "white" }}></Dashboard>
            </ListItemIcon>
            <Typography
                className={inter.className}
                variant="inherit"
                noWrap={true}
            >
              Dashboard
            </Typography>
          </MenuItem> : ""}
        </StyledMenu>
      </div>
    );
  }
}
