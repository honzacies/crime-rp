import {InterFont} from "@/app/utils/InterFont";
import {TextField} from "@mui/material";
import React from "react";

export default function DashboardInputComponent(Properties: any) {
    return (
        <TextField
            sx={{
                bgcolor: "transparent",
                border: "1px solid #2e2e2e",
                color: "white",
                '& .MuiInputBase-input': {
                    color: "white",
                    maxHeight: "30px",
                    padding: 0,
                    width: "30%",
                    fontFamily: InterFont.style.fontFamily,
                    "::-webkit-outer-spin-button, ::-webkit-inner-spin-button": {
                        "-webkit-appearance": "none",
                        margin: 0
                    }
                },
                '& .MuiInput-underline:before': {
                    borderBottom: "none"
                },
                '& .MuiInput-underline:hover:before': {
                    borderBottom: "1px solid #ffffff20"
                },
                '& .MuiInput-underline:after': {
                    borderBottom: "none"
                }
            }}
            variant="standard"
            type={Properties.type || "text"}
        />
    )
}