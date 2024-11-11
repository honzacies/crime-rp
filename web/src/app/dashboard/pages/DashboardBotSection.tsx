import {createRoot} from "react-dom/client";
import {Box} from "@mui/material";
import {grey, red} from "@mui/material/colors";
import {AccessTime, Dns, Launch, Memory, Person, Settings, Warning} from "@mui/icons-material";
import React from "react";
import DashboardBotSectionMenu from "./DashboardBotSectionMenu";

import SmallDashboardConsoleComponent from "@/app/dashboard/components/DashboardConsoleComponent";
import {
    DashboardLargeBeanIconlessButtonCompontent,
    DashboardWhiteButtonComponent
} from "@/app/dashboard/components/DashboardButtonComponent";
import DashboardConfigurationSectionMenu from "@/app/dashboard/pages/DashboardConfigurationSectionMenu";

export default function DashboardBotSection(json: any) {
    const onManageMembersClick = () => {
        const root = createRoot(json.SectionContainerRef.current)
        root.render(<DashboardBotSectionMenu sectionContainerRef={json.SectionContainerRef}/>)
    }

    const onConfigClick = () => {
        const root = createRoot(json.SectionContainerRef.current)
        root.render(<DashboardConfigurationSectionMenu sectionContainerRef={json.SectionContainerRef}/>)
    }

    return (
        <div>
            {/*first three columns containing DashboardBotClientStatus, DashboardBotClientCommands, DashboardBotClientConsole*/}
            <div style={{
                paddingTop: "20px",
                display: "flex",
                flexDirection: "row",
                width: "100%",
                justifyContent: "space-around",
                alignItems: "center"
            }}>
                <DashboardBotClientStatus json={json.json}/>
                <DashboardBotClientCommands json={json.json}/>
                <DashboardBotClientConsole json={json.json}/>
            </div>

            <div style={{
                paddingTop: "20px",
                display: "flex",
                flexDirection: "row",
                width: "100%",
                justifyContent: "space-around",
                alignItems: "center"
            }}>
                <DashboardLargeBeanIconlessButtonCompontent onClick={onManageMembersClick} height="150px" width="32%" title="Správa členů" color="white" background="#2e2e2e" description="Zde můžete spravovat členy na Discord serveru."/>
                <DashboardLargeBeanIconlessButtonCompontent onClick={onConfigClick} height="150px" width="32%" title="Konfigurace" color="white" background="#2e2e2e" description="Zde můžete spravovat konfiguraci Discord bota."/>
            </div>
        </div>
    )
}

export function DashboardBotClientStatus(json: any) {

    return (
        <Box sx={{
            p: 2,
            borderRadius: "8px",
            height: "400px",
            width: "32%",
            background: grey[900],
            border: "1px solid " + grey[800]
        }}>
            <h1 style={{fontSize: "24px"}}>Stav Bota</h1>
            <p style={{gap: "5px", color: "white", display: "flex", alignItems: "center"}}><AccessTime
                fontSize="small"/> <strong>Uptime:</strong> {json.json.clientStatus.uptime}</p>
            <p style={{gap: "5px", color: "white", display: "flex", alignItems: "center"}}><Person
                fontSize="small"/> <strong>Tvůrce:</strong> {json.json.clientStatus.creator}</p>
            <p style={{gap: "5px", color: "white", display: "flex", alignItems: "center"}}><Dns
                fontSize="small"/> <strong>Běží na:</strong> {json.json.clientStatus.discordJsVersion}</p>
            <p style={{gap: "5px", color: "white", display: "flex", alignItems: "center"}}><Memory
                fontSize="small"/> <strong>Využití RAM:</strong> {json.json.clientStatus.ramUsage}</p>
            <p style={{gap: "5px", color: "white", display: "flex", alignItems: "center"}}><Settings
                fontSize="small"/> <strong>Verze API</strong> {json.json.clientStatus.apiVersion}</p>
        </Box>
    )
}

export function DashboardBotClientCommands(json: any) {
    return (
        <Box sx={{
            p: 2,
            borderRadius: "8px",
            height: "400px",
            width: "32%",
            background: grey[900],
            border: "1px solid " + grey[800]
        }}>
            <h1 style={{fontSize: "24px", paddingBottom: "10px"}}>Příkazy</h1>
            <div style={{
                padding: "10px",
                background: red[500] + "80",
                borderRadius: "16px",
                border: "1px solid " + red[500],
                display: "flex",
                flexDirection: "row",
                gap: "10px",
                alignItems: "center"
            }}>
                <Warning fontSize="small"></Warning>
                <p style={{fontSize: "12px"}}>Tady ještě bohužel nic není, ale již brzy to tak nebude,
                    neboj...</p>
            </div>
        </Box>
    )
}

export function DashboardBotClientConsole(json: any) {
    return (
        <Box sx={{
            p: 2,
            borderRadius: "8px",
            background: grey[900],
            height: "400px",
            width: "30%",
            border: "1px solid " + grey[800]
        }}>
            <div style={{
                width: "100%",
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between"
            }}>
                <h1 style={{fontSize: "24px"}}>Konzole</h1>
                <DashboardWhiteButtonComponent startIcon={<Launch fontSize="small"/>} label="Otevřít"/>
            </div>
            <SmallDashboardConsoleComponent json={json.json}/>
        </Box>
    )
}