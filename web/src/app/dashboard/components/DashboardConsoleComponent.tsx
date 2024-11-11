import React from "react";

export default function SmallDashboardConsoleComponent(Properties: any) {
    return (
        <div style={{
            background: "#292828",
            padding: "8px",
            fontSize: "14px",
            borderRadius: "8px",
            overflowY: "hidden",
            maxHeight: "320px",
            marginTop: "10px",
            userSelect: "none",
        }}>
            {Properties.json.console.messages.map((message: { color: any; prefix: string; content: string; }) => (
                <p style={{
                    color: message.color,
                    opacity: "0.8"
                }}>{message.prefix + " " + message.content}</p>
            ))}
        </div>
    )
}