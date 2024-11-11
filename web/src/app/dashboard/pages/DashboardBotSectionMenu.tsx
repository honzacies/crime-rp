import {BackHand, Label, PermContactCalendar} from "@mui/icons-material";
import React from "react";

import {DashboardLargeBeanIconedButtonCompontent} from "@/app/dashboard/components/DashboardButtonComponent";
import {createRoot} from "react-dom/client";
import DashboardBotViewMemberTable from "@/app/dashboard/pages/DashboardBotViewMemberTable";

export default function DashboardBotSectionMenu(Properties: any) {
    const RenderMemberTable = () => {
        console.log(Properties.sectionContainerRef.current)
        const root = createRoot(Properties.sectionContainerRef.current)
        root.render(<DashboardBotViewMemberTable/>)
    }

    return (
        <div style={{padding: "10px"}}>
            <h1 style={{textAlign: "center", paddingBottom: "10px"}}>Správa členů</h1>
            <div style={{display: "flex", flexDirection: "row", width: "100%", justifyContent: "space-between" }}>
                <DashboardLargeBeanIconedButtonCompontent onClick={RenderMemberTable} width="32%" height="150px" color="white" background="#2e2e2e" icon={<PermContactCalendar sx={{fontSize: 30}}/>} title="Zobrazit seznam členů" description="Umožňuje zobrazit tabulku s členy sloužící ke správě členů."/>
                <DashboardLargeBeanIconedButtonCompontent width="32%" height="150px" color="white" background="#2e2e2e" icon={<Label sx={{fontSize: 30}}/>} title="Zobrazit role členů" description="Umožňuje zobrazit tabulku členů sloužící ke správě rolí."/>
                <DashboardLargeBeanIconedButtonCompontent width="32%" height="150px" color="white" background="#2e2e2e" icon={<BackHand sx={{fontSize: 30}}/>} title="Zobrazit seznam banů" description="Umožňuje zobrazit tabulku zabanovaných členů z Discordu."/>
            </div>
        </div>
    )
}