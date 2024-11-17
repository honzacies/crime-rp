import React from "react";
import styles from "./css/Mainpage.module.css";
import { Button } from "@mui/material";

import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

interface MainpageState {
  fivem: {
    currentPlayers: number;
  };
  discord: {
    currentMembers: number;
  };
}

import AutoStoriesIcon from "@mui/icons-material/AutoStories";
import axios from "axios";

export default class Mainpage extends React.Component {
  public state: MainpageState;

  constructor(props: any) {
    super(props);

    this.state = {
      fivem: {
        currentPlayers: 0,
      },
      discord: {
        currentMembers: 0,
      },
    };
  }

  titleBarHandleCategorySwitch(
    element: React.MouseEvent<HTMLButtonElement, MouseEvent>
  ) {
    element.currentTarget.classList.add(styles.titlebarOptionActive);
  }

  render() {
    return (
      <div className={styles.container}>
        <div className={styles.middle}>
          <div className={styles.leftHalf}>
            <p style={{ fontSize: "40px" }}>
              <strong>FiveM</strong> Roleplay
            </p>
            <h1 style={{ fontSize: "70px" }}>Crime RP</h1>
            <p style={{ fontWeight: "200", fontSize: "18px" }}>
              Jsme československý herní portál hostovaný na rozšířené platformě{" "}
              <strong>FiveM</strong> hry Grand Theft Auto V (GTA V) v rámci
              populárního herního módu <strong>roleplay</strong>.
            </p>
            <br></br>
            <div style={{ display: "flex", flexDirection: "row", gap: "20px" }}>
              <Button
                variant="contained"
                sx={{
                  display: "flex",
                  gap: "10px",
                  textTransform: "none",
                  background: "#d3180b",
                }}
                className={inter.className}
              >
                <AutoStoriesIcon />
                <p>Connect</p>
              </Button>
              <Button
                variant="contained"
                sx={{
                  display: "flex",
                  gap: "10px",
                  textTransform: "none",
                  background: "#710808",
                }}
                className={inter.className}
              >
                <AutoStoriesIcon />
                <p>Tutorial</p>
              </Button>
            </div>
          </div>
          <div className={styles.rightHalf}>
            <img src="./img/postavy.png"></img>
          </div>
        </div>
        <div className={styles.bottom}>
          <div className={styles.fivemBanner}>
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                gap: "20px",
                alignItems: "center",
              }}
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                version="1.0"
                width="100px"
                height="100px"
                viewBox="0 0 1183.000000 1308.000000"
                preserveAspectRatio="xMidYMid meet"
              >
                <g
                  transform="translate(0.000000,1308.000000) scale(0.100000,-0.100000)"
                  fill="white"
                  stroke="none"
                >
                  <path d="M4460 12503 c-111 -318 -371 -1057 -578 -1643 -206 -586 -377 -1082 -380 -1102 -2 -23 0 -38 6 -38 23 0 357 309 2577 2384 517 483 962 900 990 927 l50 49 -1231 0 -1231 0 -203 -577z" />
                  <path d="M7283 12898 c-384 -368 -1003 -966 -1433 -1383 -573 -555 -2201 -2128 -2370 -2289 -63 -61 -162 -155 -219 -211 l-104 -100 -307 -800 c-169 -440 -311 -810 -314 -822 -14 -44 20 -24 125 74 268 250 3877 3763 4923 4794 l90 88 -13 68 c-15 83 -144 475 -197 597 -22 49 -44 91 -51 93 -7 3 -65 -46 -130 -109z" />
                  <path d="M7864 11562 c-100 -79 -488 -456 -1213 -1178 l-745 -741 27 -104 c33 -126 84 -269 108 -300 l17 -23 34 26 c76 58 557 526 1250 1216 l736 734 -39 110 c-46 129 -107 280 -118 291 -5 4 -30 -9 -57 -31z" />
                  <path d="M8205 10098 c-288 -241 -1058 -897 -1325 -1128 -459 -398 -601 -535 -616 -596 -4 -15 41 -183 126 -471 364 -1237 2048 -6926 2259 -7631 38 -129 72 -236 74 -239 25 -24 228 -28 1587 -28 784 0 1446 4 1473 8 29 5 47 13 47 22 0 65 -2854 8590 -3360 10038 -34 97 -67 177 -74 177 -6 -1 -92 -69 -191 -152z" />
                  <path d="M4610 8334 c-525 -537 -1317 -1347 -1760 -1800 l-805 -824 -73 -192 c-117 -312 -147 -408 -124 -408 28 0 479 428 1397 1324 597 583 1928 1888 2157 2115 l198 196 -12 283 c-7 155 -15 282 -18 282 -3 0 -435 -440 -960 -976z" />
                  <path d="M4810 6960 c-181 -169 -1126 -1105 -2455 -2432 l-1121 -1118 -353 -973 c-479 -1316 -779 -2145 -834 -2305 l-46 -132 1551 2 1552 3 63 240 c35 132 293 1122 574 2200 637 2447 948 3637 1095 4194 63 239 112 436 110 438 -3 3 -64 -50 -136 -117z" />
                </g>
              </svg>
              <div>
                <h1>IP Adresa</h1>
                <p>nigger.test:30120</p>
              </div>
            </div>
            <div></div>
          </div>
          <DiscordBanner />
        </div>
      </div>
    );
  }
}

interface DiscordBannerState {
  discordLoaded: boolean;
  discord: {
    type: number;
    code: string;
    expires_at: number | null;
    guild: {
      id: string;
      name: string;
      splash: string;
      banner: string;
      description: string;
      icon: string;
      features: [];
      verification_level: number;
      vanity_url_code: string;
      nsfw_level: number;
      nsfw: boolean;
      premium_subscription_count: number;
    };
    guild_id: string;
    channel: {
      id: string;
      type: string;
      name: string;
    };
    approximate_member_count: number;
    approximate_presence_count: number;
  };
}

export class DiscordBanner extends React.Component {
  public state: DiscordBannerState;

  constructor(props: any) {
    super(props);

    this.state = {
      discordLoaded: false,
      discord: {
        type: 0,
        code: "",
        expires_at: null,
        guild: {
          id: "",
          name: "",
          splash: "",
          banner: "",
          description: "",
          icon: "",
          features: [],
          verification_level: 0,
          vanity_url_code: "",
          nsfw_level: 0,
          nsfw: false,
          premium_subscription_count: 0,
        },
        guild_id: "",
        channel: {
          id: "",
          type: "",
          name: "",
        },
        approximate_member_count: 0,
        approximate_presence_count: 0,
      },
    };
  }

  componentDidMount(): void {
    this.fetchDiscord();
  }

  fetchDiscord() {
    axios
      .get(
        "https://discord.com/api/v9/invites/crimeroleplay?with_counts=true&with_expiration=true"
      )
      .then((request) => {
        const json = request.data;
        if (request.status === 200) {
          this.setState({
            discordLoaded: true,
            discord: json,
          });
          console.log(json);
        }
      });
  }

  render() {
    return (
      <div
        className={styles.discordBanner}
        style={{
          background: this.state.discordLoaded ? `url(https://cdn.discordapp.com/splashes/${this.state.discord.guild.id}/${this.state.discord.guild.splash}.webp?size=600) no-repeat center` : "",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "calc(100% + 40px)",
            height: "calc(100% + 40px)",
            left: "-20px",
            top: "-20px",
            borderRadius: "16px",
            backdropFilter: "blur(3px) brightness(0.5)",
            display: "flex",
            flexDirection: "row",
            justifyContent: "flex-start",
          }}
        >
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              gap: "20px",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <img
              style={{ paddingLeft: "20px" }}
              src={
                "https://cdn.discordapp.com/icons/" +
                this.state.discord.guild.id +
                "/" +
                this.state.discord.guild.icon +
                ".webp?size=600"
              }
            ></img>
            <div>
              <h2 style={{ fontWeight: "400", fontSize: "16px" }}>
                Připoj se k nám ještě dnes na náš Discord server!
              </h2>
              <h1>{this.state.discord.guild.name}</h1>
              <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
                <div
                  style={{ display: "flex", gap: "4px", alignItems: "center" }}
                >
                  <div
                    style={{
                      background: "#23a559",
                      width: "16px",
                      height: "16px",
                      borderRadius: "16px",
                    }}
                  ></div>
                  <p style={{ fontSize: "14px" }}>
                    {this.state.discord.approximate_presence_count} aktivních
                    členů
                  </p>
                </div>
                <div
                  style={{ display: "flex", gap: "4px", alignItems: "center" }}
                >
                  <div
                    style={{
                      background: "#80848e",
                      width: "16px",
                      height: "16px",
                      borderRadius: "16px",
                    }}
                  ></div>
                  <p style={{ fontSize: "14px" }}>
                    {this.state.discord.approximate_member_count} celkem členů
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  renderOld() {
    return (
      <div className={styles.discordBanner}>
        <div
          style={{
            display: "flex",
            flexDirection: "row",
            gap: "20px",
            alignItems: "center",
          }}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            version="1.0"
            width="100px"
            height="100px"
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
          <div>
            <h1>Discord</h1>
            <p>Přidej se k {this.state.discord.type} hráčům!</p>
          </div>
        </div>
        <div></div>
      </div>
    );
  }
}
