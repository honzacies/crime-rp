import React from "react";

import "@material/web/icon/icon.js";
import "@material/web/button/filled-button.js";
import {InterFont} from "@/app/utils/InterFont";
import {createRoot} from "react-dom/client";

export class VypadekErrorNotification extends React.Component<any, any> {

    close() {
        // @ts-ignore
        const root = createRoot(document.querySelector("#app-notifications") as Container)
        root.render("")
    }

    render() {
        return (
            <div style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: "20px",
                padding: "20px",
                background: "var(--md-sys-color-surface-container)",
                border: "1px solid var(--md-sys-color-surface-container-highest)",
                borderRadius: "16px",
                boxShadow: "0 0 20px 1px var(--md-sys-color-surface-container-highest)",
                userSelect: "none",
            }}>
                <div>
                    {/*@ts-ignore*/}
                    <md-icon style={{ fontSize: "27px" }}>warning</md-icon>
                </div>
                <div>
                    <h1 style={{fontSize: "20px"}}>Chyba při komunikaci s námi!</h1>
                    <p style={{fontSize: "14px"}}>Nemůžeme se zkontaktovat s našim serverem... Moc se omlouváme.</p>
                </div>
                <div>
                    {/*@ts-ignore*/}
                    <md-filled-button onClick={this.close} style={{ "--md-filled-button-label-text-font" : InterFont.style.fontFamily, padding: "10px 15px" }}>Zavřít</md-filled-button>
                </div>
            </div>
        )
    }
}

export class WebSocketNotWorkingNotification extends React.Component<any, any> {

    close() {
        // @ts-ignore
        const root = createRoot(document.querySelector("#app-notifications") as Container)
        root.render("")
    }

    render() {
        return (
            <div style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                gap: "20px",
                padding: "20px",
                background: "var(--md-sys-color-surface-container)",
                border: "1px solid var(--md-sys-color-surface-container-highest)",
                borderRadius: "16px",
                boxShadow: "0 0 20px 1px var(--md-sys-color-surface-container-highest)",
                userSelect: "none",
            }}>
                <div>
                    {/*@ts-ignore*/}
                    <md-icon style={{ fontSize: "27px" }}>warning</md-icon>
                </div>
                <div>
                    <h1 style={{fontSize: "20px"}}>Chyba při komunikaci s námi!</h1>
                    <p style={{fontSize: "14px"}}>Nepodařilo se vytvořit WebSocket mezi serverem a tvým clientem.</p>
                </div>
                <div>
                    {/*@ts-ignore*/}
                    <md-filled-button onClick={this.close} style={{ "--md-filled-button-label-text-font" : InterFont.style.fontFamily, padding: "10px 15px" }}>Zavřít</md-filled-button>
                </div>
            </div>
        )
    }
}