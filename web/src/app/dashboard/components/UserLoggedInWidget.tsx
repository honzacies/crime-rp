import {Avatar, IconButton} from "@mui/material";
import React from "react";
import {Logout} from "@mui/icons-material";

export function UserLoggedInDashboardWidget(Properties: any) {
    const logOut = () => {
        return console.log("not yet")
    }

    return (
        <div style={{
            display: "flex",
            flexDirection: "row",
            gap: "10px",
            alignItems: "center",
            padding: "10px",
            borderRadius: "3px",
            width: "250px",
            background: Properties.color + "80",
            border: "1px solid " + Properties.color,
            boxShadow: Properties.color + " 0px 0px 179px 10px"
        }}>
            <Avatar src={Properties.json.discord.avatar}></Avatar>
            <div style={{width: "100%", overflow: "hidden"}}>
                <h1 style={{fontSize: "20px", margin: "0"}}>
                    {Properties.json.discord.displayName}
                </h1>
                <p style={{fontSize: "12px", margin: "0", color: "#ffffff80"}}>
                    @{Properties.json.discord.username}
                </p>
            </div>
            {Properties.ShowLogoutButton ? <div
                style={{
                    display: "flex",
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center"
                }}>
                <IconButton sx={{"&:hover": {backgroundColor: "#ffffff40"}}}>
                    <Logout style={{color: "white"}}></Logout>
                </IconButton>
            </div> : ""}
        </div>
    )
}