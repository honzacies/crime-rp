import {Box, Button} from "@mui/material";
import {grey} from "@mui/material/colors";
import React from "react";

import {Inter} from "next/font/google"
const inter = Inter({
    subsets: ["latin"],
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function DashboardError() {
    return (
        <div>
            <div style={{position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)"}}>
                <Box className={inter.className} sx={{
                    padding: 4,
                    borderRadius: 4,
                    border: "1px solid #2e2e2e",
                    backgroundColor: "transparent",
                    color: "#fff",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center"
                }}>
                    <h1>Omlouvám se!</h1>
                    <p>Z nějakého důvodu došlo k chybě, zkus to prosím později!</p>
                    <br/>
                    <Button onClick={() => {
                        location.href = "/"
                    }} sx={{
                        borderRadius: "40px",
                        backgroundColor: "white",
                        color: "black",
                        textTransform: "none",
                        padding: "10px 20px",
                        "&:hover": {
                            backgroundColor: grey[200]
                        }
                    }} className={inter.className}>Domů</Button>
                </Box>
            </div>
        </div>
    )
}