import React, {useEffect, useRef} from "react";
import styles from "./MujProfilDiscord.module.css";

// @ts-ignore
import {Tilt} from '@jdion/tilt-react'
import {Avatar} from "@mui/material";
import moment from "moment";

export default class MujProfilDiscord extends React.Component<any, any> {
    constructor(props: any) {
        super(props);

        this.state = this.props.info

        console.log(this.state)
    }

    componentDidMount() {
        const percentage = calculateXpPercentage(this.state.discord.leveling.currentXp, this.state.discord.leveling.requiredXp)

        function calculateXpPercentage(currentXp: number, requiredXp: number) {
            // Calculate the percentage of XP gained towards the next level
            const percentage = (currentXp / requiredXp) * 100;

            // Ensure the percentage is not greater than 100
            return Math.min(percentage, 100);
        }


        // @ts-ignore
        document.querySelector("#userLevelProgress").style.width = `${percentage}%`
    }

    render() {
        return (
            <div style={{
                position: "relative",
                width: "70%",
                left: "50%",
                transform: "translate(-50%, 0)",
                top: "150px",
                display: "flex",
                justifyContent: "center",
                alignItems: "center"
            }}>
                {/*@ts-ignore*/}
                <Tilt scale={1.2} glare={true} maxGlare={1} speed={200} style={{
                    background: "linear-gradient(166deg, rgba(87,99,238,1) -20%, #f2be69 110%)",
                    userSelect: "none",
                    padding: "20px",
                    border: "1px solid",
                    width: "400px",
                    height: "600px",
                    borderRadius: "16px"
                }}>
                    <div style={{
                        width: "100%",
                        padding: "10px",
                        height: "150px",
                        display: "flex",
                        flexDirection: "row",
                        justifyContent: "space-around",
                        alignItems: "center",
                        gap: "20px"
                    }}>
                        <div>
                            {/*@ts-ignore*/}
                            <Avatar src={this.state.discord.avatar.split("?")[0] + "?size=256"}
                                    draggable={false}
                                    style={{
                                        width: "120px",
                                        height: "120px",
                                        userSelect: "none",
                                        pointerEvents: "none"
                                    }}></Avatar>
                        </div>
                        <div style={{
                            width: "200px",
                            height: "100%",
                            display: "flex",
                            flexDirection: "column",
                            gap: "5px",
                            justifyContent: "center"
                        }}>
                            <h1 style={{fontSize: "20px"}}>{this.state.discord.displayName}</h1>
                            <p style={{fontSize: "16px"}}>{this.state.discord.username}</p>
                        </div>
                    </div>
                    <div style={{width: "100%", padding: "20px 10px"}}>
                        <h1 style={{fontSize: "24px"}}>Role</h1>
                        <div style={{
                            padding: "5px",
                            display: "flex",
                            flexDirection: "row",
                            gap: "5px",
                            flexWrap: "wrap"
                        }}>
                            {this.state.discord.guildMemberRoles.map((role: any) => {
                                return role.name !== "@everyone" ? (
                                    <div style={{
                                        padding: "5px",
                                        borderRadius: "8px",
                                        background: role.color + "40",
                                        border: "1px solid " + role.color + "80",
                                        display: "flex",
                                        gap: "10px"
                                    }}>
                                        <div style={{
                                            width: "15px",
                                            height: "15px",
                                            background: role.color,
                                            borderRadius: "15px"
                                        }}></div>
                                        <p style={{fontSize: "12px"}}>{role.name}</p>
                                    </div>
                                ) : () => {
                                }
                            })}
                        </div>
                        <div style={{paddingTop: "10px"}}></div>
                        <h1 style={{fontSize: "24px"}}>Level</h1>
                        <div style={{padding: "10px"}}>
                            <div>
                                <div style={{
                                    display: "flex",
                                    width: "100%",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    paddingBottom: "5px"
                                }}>
                                    <p>{this.state.discord.leveling.currentXp} xp</p>
                                    <p>{this.state.discord.leveling.requiredXp} xp</p>
                                </div>
                                <div style={{
                                    width: "100%",
                                    background: "#ffffff80",
                                    borderRadius: "5px",
                                    height: "5px"
                                }}>
                                    <div id="userLevelProgress" style={{
                                        position: "relative",
                                        left: "0",
                                        top: "0",
                                        background: "var(--md-sys-color-tertiary)",
                                        width: "0%",
                                        height: "5px",
                                        borderRadius: "5px",
                                        transition: "0.2s all ease-in-out",
                                    }}></div>
                                </div>
                                <div style={{
                                    display: "flex",
                                    width: "100%",
                                    justifyContent: "space-between",
                                    alignItems: "center",
                                    paddingBottom: "5px",
                                    paddingTop: "5px"
                                }}>
                                    <p style={{fontWeight: "bold"}}>Level {this.state.discord.leveling.level - 1}</p>
                                    <p style={{fontWeight: "bold"}}>Level {this.state.discord.leveling.level}</p>
                                </div>
                            </div>
                        </div>
                        <h1 style={{fontSize: "24px"}}>Registroval ses</h1>
                        <p>
                            {moment(this.state.discord.authorizedAt).format("DD/MM/YYYY HH:mm:ss")}
                        </p>
                        <h1 style={{fontSize: "24px", paddingTop: "5px" }}>Na serveru od</h1>
                        <p>
                            {moment(this.state.discord.createdAt).format("DD/MM/YYYY HH:mm:ss")}
                        </p>
                    </div>
                </Tilt>
            </div>
        )
    }
}