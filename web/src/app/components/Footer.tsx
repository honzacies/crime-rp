import React, { createRef } from "react";
import styles from "./css/Footer.module.css";
import Image from "next/image";

import { Inter } from "next/font/google";

const inter = Inter({
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default class Footer extends React.Component {
  constructor(props: any) {
    super(props);
  }

  render() {
    return (
        <div className={styles.footer}>
            <div className={styles.container}>
                <p>© 2024 CrimeRP - Všechna práva vyhrazena.</p>
                <p>•</p>
                <p>Verze: 1.0.0</p>
            </div>
        </div>
    );
  }
}
