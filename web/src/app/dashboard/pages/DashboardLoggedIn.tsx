import React, {createRef, LegacyRef, useEffect, useState} from "react";
import {FastAverageColor} from "fast-average-color";
import axios from "axios";
import {createRoot} from "react-dom/client";
import { Alert } from "@mui/material";
import DashboardBotSection from "./DashboardBotSection";
import {UserLoggedInDashboardWidget} from "@/app/dashboard/components/UserLoggedInWidget";
import DashboardMenuComponent from "@/app/dashboard/components/DashboardMenuComponent";

export default function DashboardLoggedIn(this: any, json: any) {
    const [color, setColor] = useState<string>("")
    const sectionContainerRef = createRef()

    useEffect(() => {
        const fac = new FastAverageColor()
        fac.getColorAsync(json.json.discord.avatar).then((color) => {
            // @ts-ignore
            setColor(color.hex)
        })
    }, []);

    const botRender = () => {
        axios.get("/api/RequestClientData", {}).then((ApiResponse) => {
            // @ts-ignore
            const root = createRoot(sectionContainerRef.current)
            root.render(<DashboardBotSection json={ApiResponse.data} SectionContainerRef={sectionContainerRef}/>)
        }).catch((e) => {
            if (e) {
                return (
                    <Alert severity="error">Chyba při načítání panelu pro bota!</Alert>
                )
            }
        })
    }

    return (
        <div>
            <div style={{
                position: "fixed",
                left: "0px",
                top: "0px",
                width: "100%",
                bottom: "0px",
                background: "transparent"
            }}>
                <div style={{
                    position: "relative",
                    left: "10px",
                    top: "10px",
                    width: "250px",
                    height: "calc(100% - 20px)",
                    background: "transparent"
                }}>
                    <UserLoggedInDashboardWidget json={json.json} color={color} ShowLogoutButton={true}/>
                    <DashboardMenuComponent color={color} sectionContainerRef={sectionContainerRef}/>
                </div>
            </div>
            <div ref={sectionContainerRef as LegacyRef<HTMLDivElement>} style={{
                position: "absolute",
                top: "10px",
                left: "270px",
                width: "calc(100% - 20px - 250px - 10px)",
                background: "#1e1e1e",
                borderRadius: "16px",
                height: "calc(100% - 20px)",
            }}>
            </div>
        </div>
    )
}