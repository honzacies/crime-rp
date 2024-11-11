import {useEffect, useState} from "react";
import axios from "axios";

export default function DashboardBotViewMemberTable() {
    return (
        <div style={{ padding: "20px 10px" }}>
            <h1>Seznam členů</h1>
            <DashboardDiscordMemberListTable/>
        </div>
    )
}

export function DashboardDiscordMemberListTable() {
    const [memberListTable, setMemberListTable] = useState([])

    useEffect(() => {
        axios.get("/RequestDiscordMemberListTable").then((ApiResponse) => {
            if(ApiResponse.status === 200) {
               return (
                   <div>

                   </div>
               )
            } else {
                console.log(ApiResponse.status)
            }
        })
    })

    return (
        <div>

        </div>
    )
}