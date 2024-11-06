import React, { createRef } from "react";
import styles from "./css/AboutUs.module.css";
import Image from "next/image";

import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";

export default class AboutUs extends React.Component {
  constructor(props: any) {
    super(props);
  }

  render() {
    return (
      <div className={styles.container}>
        <div className={styles.middle}>
          <div style={{ display: "flex", gap: "10px", alignItems: "center" }}>
            <InfoOutlinedIcon fontSize="large" />
            <h1>O NÁS</h1>
          </div>
          <div style={{ height: "50px", width: "100%" }}></div>
          <div
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "flex-start",
              justifyContent: "center",
              gap: "20px",
            }}
          >
            <Image
              height="250"
              width={(16 / 9) * 250}
              src="/img/about_us.png"
              alt="O nás (obrázek)"
              style={{ borderRadius: "16px" }}
            />
            <div
              className={styles.aboutUsText}
              style={{ display: "flex", flexDirection: "column", gap: "20px" }}
            >
              <p>
                Jsme československý herní portál hostovaný na rozšířené
                platformě FiveM hry Grand Theft Auto V (GTA V) v rámci
                populárního herního módu roleplay.
              </p>
              <p>
                Server byl poprvé spuštěn dne 07.01.2022 a již v jeho začátcích
                si vybudoval velmi silnou komunitu, která dodnes drží server na
                vysokých příčkách mezi ostatními českými servery.
              </p>
              <p>
                Náš úspěch připisujeme právě komunikací mezi vedením serveru a
                samotnou komunitou.
              </p>
              <p>O kvalitu roleplaye se stará velmi početný admin tým.</p>
              <p>Ten má na starost hlídat všechny hráče na serveru, aby dodržovali pravidla a zároveň jim pomáhat v případě
              problémů.</p>
            </div>
          </div>
          <div
            style={{ position: "relative", width: "100%", background: "" }}
          ></div>
        </div>
      </div>
    );
  }
}
