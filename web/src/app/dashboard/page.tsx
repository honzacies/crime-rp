"use client"

import {CircularProgress} from "@mui/material";
import {useEffect} from "react";
import axios from "axios";
import getCookie from "@/app/utils/CookieManager";
import Bowser from "bowser";

export default function DashboardPage() {
    // @ts-ignore
    useEffect(() => {
        if (getCookie("UAT") === null) {
            return location.href = "/"
        }

        const UA = navigator.userAgent
        const b = Bowser.getParser(UA)
        const p = b.getPlatform()
        const o = b.getOS()
        const a = b.getBrowser()

        axios.post("/api/RequestSession", {
            d: `${p.type}`,
            o: `${o.name} ${o.version}`,
            b: `${a.name} ${a.version}`
        }, {}).then((ApiResponse) => {
            console.log(ApiResponse.data)
        })
            .catch((err) => {
                console.log(err)
            })
    })

    return (
        <div>
            <CircularProgress sx={{position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)"}}
                              color="inherit"></CircularProgress>
        </div>
    )
}