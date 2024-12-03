import React, {createRef, useEffect} from "react";
import getCookie from "@/app/utils/CookieManager";
import Bowser from "bowser";
import axios from "axios";
import {createRoot} from "react-dom/client";
import {CircularProgress} from "@mui/material";
import DashboardError from "./DashboardError";
import DashboardLoggedIn from "./DashboardLoggedIn";

export default function DashboardPage() {
    const divRef = createRef()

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
            axios.post("/api/RequestSession", {
                d: `${p.type}`,
                o: `${o.name} ${o.version}`,
                b: `${a.name} ${a.version}`
            }, {}).then((AnotherApiResponse) => {
                if (AnotherApiResponse.data.status === 200) {
                    // @ts-ignore
                    const root = createRoot(divRef.current)
                    // @ts-ignore
                    root.render(<DashboardLoggedIn json={AnotherApiResponse.data.json}/>)
                } else {
                    return location.href = "/"
                }
            })
        })
            .catch((err) => {
                // @ts-ignore
                const root = createRoot(divRef.current)
                root.render(<DashboardError/>)
            })
    })

    return (
        // @ts-ignore
        <div style={{ background: "#2d1b18", position: "fixed", width: "100%", height: "100%" }} ref={divRef}>
            <CircularProgress sx={{position: "absolute", left: "50%", top: "50%", transform: "translate(-50%,-50%)"}}
                              style={{ color: "#fcdbd6" }}></CircularProgress>
        </div>
    )
}