"use client"
import Titlebar from "../components/Titlebar";
import MujProfil from "../components/MujProfil"
import styles from "../page.module.css";
import Footer from "../components/Footer";

export default function MujProfilPage() {
  return (
    <div>
      <Titlebar />
      <MujProfil />
      <Footer />
    </div>
  );
}
