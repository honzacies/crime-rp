import React from "react";

interface DomuState {
    DiscordWidget: {
        isShown: boolean;
        receivedServerInfo: boolean;
        serverInfo: {
            serverBannerUrl: string,
            serverIconUrl: string,
            serverName: string,
            activeMembers: number,
            totalMembers: number
        }
    }
}

export default class DomuContent extends React.Component {
    constructor(props: any) {
        super(props)

        this.state = {
            DiscordWidget: {
                isShown: false,
                receivedServerInfo: false,
                serverInfo: {
                    serverBannerUrl: "",
                    serverIconUrl: "",
                    serverName: "",
                    activeMembers: 0,
                    totalMembers: 0
                }
            }
        }
    }

    render() {
        return (
            <div style={{
                position: "relative",
                left: "50%",
                top: "0",
                height: "100%",
                transform: "translate(-50%)",
                width: "100%",
                padding: "0px"
            }}>
                <div style={{
                    position: "relative",
                    top: 0,
                    left: 0,
                    width: "100%",
                    height: "100%",
                    background: "url('./img/bg.jpg')",
                    opacity: "0.4"
                }}>
                    <div style={{
                        background: "#00000020",
                        position: "relative",
                        top: "0",
                        left: "0",
                        width: "100%",
                        height: "100%",
                        backdropFilter: "blur(10px)"
                    }}></div>
                </div>
                <div style={{
                    position: "absolute",
                    top: "0",
                    left: "0",
                    padding: "20px",
                    width: "100%",
                    height: "100%"
                }}>
                    {/*<div style={{ position: "relative", top: "50%", left: "50%", transform: "translate(-50%,-50%)", display: "flex", alignItems: "center", justifyContent: "center"}}>*/}
                    {/*    <div style={{ display: "flex", flexDirection: "row", justifyContent: "center", background: "#2d1b1860", width: "60%" }}>*/}
                    {/*        <div>*/}
                    {/*            <h1>Crime Roleplay</h1>*/}
                    {/*            <p>Jsme československý herní FiveM server v rámci populárního herního módu roleplay.</p>*/}
                    {/*        </div>*/}
                    {/*        <div></div>*/}
                    {/*    </div>*/}
                    {/*</div>*/}
                </div>
            </div>
        )
    }
}
