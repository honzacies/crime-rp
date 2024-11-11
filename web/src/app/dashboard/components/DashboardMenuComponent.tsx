import {Alert, List, ListItemButton, ListItemIcon, ListItemText, ListSubheader} from "@mui/material";
import {SmartToyOutlined} from "@mui/icons-material";
import React, {useState} from "react";
import {InterFont} from "../../utils/InterFont"
import axios from "axios";
import {createRoot} from "react-dom/client";
import DashboardBotSection from "@/app/dashboard/pages/DashboardBotSection";

export default function DashboardMenuComponent(Properties: any) {
    const [isBotClicked, setBotClicked] = useState(false)

    const BotRender = () => {
        axios.get("/api/RequestClientData", {}).then((ApiResponse) => {
            // @ts-ignore
            const root = createRoot(Properties.sectionContainerRef.current)
            root.render(<DashboardBotSection json={ApiResponse.data} SectionContainerRef={Properties.sectionContainerRef}/>)
            setBotClicked(true)
        }).catch((e) => {
            if (e) {
                return (
                    <Alert severity="error">Chyba při načítání panelu pro bota!</Alert>
                )
            }
        })
    }

    return (
        <List sx={{
            gap: "10px",
            padding: "10px",
            borderRadius: "3px",
            width: "250px",
            background: Properties.color + "80",
            border: "1px solid " + Properties.color,
            boxShadow: Properties.color + " 0px 0px 179px 10px",
            marginTop: "10px"
            // @ts-ignore
        }} subheader={<ListSubheader class={InterFont.className} sx={{
            background: "transparent",
            color: "white",
            padding: "0"
        }}>Konfigurace</ListSubheader>}>
            <DashboardMenuComponentOptionButton icon={<SmartToyOutlined sx={{fill: "white"}}></SmartToyOutlined>} text="Bot" callback={BotRender} clickedCheck={isBotClicked}/>
        </List>
    )
}

export function DashboardMenuComponentOptionButton(Properties: any) {
    return (
        <ListItemButton onClick={Properties.callback} sx={{gap: "10px", borderRadius: "16px", background: Properties.clickedCheck ? Properties.color : "transparent", border: Properties.clickedCheck ? "1px solid " + Properties.color : "none", backgroundColor: Properties.clickedCheck ? "#ffffff20 !important" : "transparent"}}>
            <ListItemIcon sx={{minWidth: 'unset'}}>
                {Properties.icon}
            </ListItemIcon>
            <ListItemText primary={<span className={InterFont.className}>{Properties.text}</span>} className={InterFont.className}/>
        </ListItemButton>
    )
}