"use client";
import Titlebar from "./components/Titlebar";
import Mainpage from "./components/Mainpage";
import AboutUs from "./components/AboutUs"

import styles from "./page.module.css";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <div>
      <div className={styles.background}>
        <img src="./img/bg.jpg"></img>
      </div>
      <Mainpage />
      <Titlebar />
      <AboutUs />
      <Footer />
    </div>
  );
}
