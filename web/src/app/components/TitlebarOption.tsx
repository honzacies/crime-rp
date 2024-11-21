import {InterFont} from "@/app/utils/InterFont";
import {grey} from "@mui/material/colors";
import React from "react";

interface TitlebarOptionProps {
    icon?: React.JSX.Element
}

interface TitlebarOptionProps {
    iconFilled?: React.JSX.Element
}

interface TitlebarOptionProps {
    onClick?: void
}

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
                "--md-sys-color-outline": props.targetState ? "#680200" : "transparent",
                "--md-sys-color-primary": props.targetState ? "#ffb4a8" : "#ffffff80",
                "--md-outlined-button-label-text-font": InterFont.style.fontFamily,
                "--md-outlined-button-container-shape": "16px",
                background: props.targetState ? "#680200" : "transparent"
            }} onClick={props.whenClick}>
                {props.targetState ? props.iconFilled : props.icon}
                {/*@ts-ignore*/}
            </md-outlined-button>
            <p style={{
                color: props.targetState ? "#ffb4a8" : "#ffffff80",
                fontSize: "12px",
                paddingTop: "2px"
            }}>{props.title}</p>
        </div>
    )
}