import {InterFont} from "@/app/utils/InterFont";
import {grey} from "@mui/material/colors";
import React from "react";

export default function TitlebarOption(props: any) {
    return (
        <div style={{display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center"}}>
            {/*@ts-ignore*/}
            <md-outlined-button style={{
                fontFamily: InterFont.style.fontFamily,
                width: "56px",
                height: "26px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                "--md-sys-color-outline": "transparent",
                "--md-sys-color-primary": props.targetState.active ? "white" : "#ffffff80",
                "--md-outlined-button-label-text-font": InterFont.style.fontFamily,
                "--md-outlined-button-container-shape": "16px",
                background: props.targetState.active ? grey[900] : "transparent"
            }} onClick={props.onClick}>
                {props.targetState.active ? props.iconFilled : props.icon}
                {/*@ts-ignore*/}
            </md-outlined-button>
            <p style={{color: props.targetState.active ? "white" : "#ffffff80", fontSize: "12px"}}>{props.title}</p>
        </div>
    )
}