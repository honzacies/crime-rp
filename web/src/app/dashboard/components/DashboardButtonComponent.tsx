import {Launch} from "@mui/icons-material";
import {grey} from "@mui/material/colors";
import {Button, ButtonBase} from "@mui/material";
import React from "react";
import {InterFont} from "@/app/utils/InterFont";

export const DashboardWhiteButtonComponent = (Properties: any) => {
    return (
        <Button className={InterFont.className} startIcon={Properties.startIcon} variant="contained"
                sx={{
                    textTransform: "none",
                    borderRadius: "50px",
                    fontWeight: "400",
                    background: "white",
                    color: "black",
                    "&:hover": {
                        background: grey[400]
                    },
                }}>{Properties.label}</Button>
    )
}

export const DashboardLargeBeanIconlessButtonCompontent = (Properties: any) => {
    return (
        <ButtonBase onClick={Properties.onClick} className={InterFont.className} sx={{
            height: Properties.height,
            width: Properties.width,
            borderRadius: "50px",
            border: "1px solid " + Properties.background,
            padding: "20px",
            display: "flex",
            flexDirection: "row",
            flexWrap: "nowrap",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            background: "transparent",
            color: Properties.color,
            transition: "0.2s all",
            "&:hover": {
                background: "#2e2e2e",
            },
            textAlign: "center",
            fontSize: "16px"
        }}>
            <div>
                {Properties.title ? <h2>{Properties.title}</h2> : ""}
                {Properties.description ? <p>{Properties.description}</p> : ""}
            </div>
        </ButtonBase>
    )
}

export const DashboardLargeBeanIconedButtonCompontent = (Properties: any) => {
    return (
        <ButtonBase onClick={Properties.onClick} className={InterFont.className} sx={{
            height: Properties.height,
            width: Properties.width,
            borderRadius: "50px",
            border: "1px solid " + Properties.background,
            padding: "20px",
            display: "flex",
            flexDirection: "row",
            flexWrap: "nowrap",
            alignItems: "center",
            justifyContent: "center",
            cursor: "pointer",
            background: "transparent",
            color: Properties.color,
            transition: "0.2s all",
            "&:hover": {
                background: "#2e2e2e",
            },
            textAlign: "center",
            fontSize: "16px"
        }}>
            <div>
                {Properties.icon}
                {Properties.title ? <h2>{Properties.title}</h2> : ""}
                {Properties.description ? <p>{Properties.description}</p> : ""}
            </div>
        </ButtonBase>
    )
}