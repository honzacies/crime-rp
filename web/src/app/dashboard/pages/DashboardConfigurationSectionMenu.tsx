import {BackHand, Label, PermContactCalendar, Warning} from "@mui/icons-material";
import React from "react";

import {DashboardLargeBeanIconedButtonCompontent} from "@/app/dashboard/components/DashboardButtonComponent";
import {grey, red} from "@mui/material/colors";
import {Box, Checkbox, FormControl, FormControlLabel, FormHelperText, MenuItem, Select, TextField} from "@mui/material";
import axios from "axios";
import {InterFont} from "@/app/utils/InterFont";
import DashboardInputComponent from "@/app/dashboard/components/DashboardInputComponent";

interface DashboardConfigurationSectionMenuProps {
    // Define your props here
}

interface DashboardConfigurationSectionMenuState {
    Config: any;
}

interface DashboardConfigurationSectionMenuProps {
    sectionContainerRef?: unknown
}

export default class DashboardConfigurationSectionMenu extends React.Component<DashboardConfigurationSectionMenuProps, DashboardConfigurationSectionMenuState> {
    constructor(props: DashboardConfigurationSectionMenuProps) {
        super(props);
        this.state = {
            Config: {},
        };
    }

    componentDidMount() {
        axios.get("/api/RequestConfigurations")
            .then((ApiResponse) => {
                this.setState({Config: ApiResponse.data.ClientConfig});
                console.log(this.state.Config);
            })
            .catch((e) => {
                if (e) {
                    return console.log(e);
                }
            });
    }

    render() {
        return (
            <div style={{padding: "10px"}}>
                <h1 style={{textAlign: "center", paddingBottom: "10px"}}>Správa konfigurace</h1>
                <div style={{display: "flex", flexDirection: "row", width: "100%", justifyContent: "space-between"}}>
                    <DashboardConfigurationBoxOne title="Anti Ghost Ping" checked={true}/>
                </div>
            </div>
        );
    }
}

interface DashboardConfigurationBoxOneProps {
    title: string;
    checked: boolean;
}

interface DashboardConfigurationBoxOneState {
    Value: boolean;
}

export class DashboardConfigurationBoxOne extends React.Component<DashboardConfigurationBoxOneProps, DashboardConfigurationBoxOneState> {
    constructor(props: DashboardConfigurationBoxOneProps) {
        super(props);
        this.state = {
            Value: this.props.checked,
        };
    }

    onChange = (event: any) => {
        this.setState({Value: !this.state.Value});
    };

    render() {
        return (
            <Box sx={{
                p: 2,
                borderRadius: "8px",
                height: "400px",
                width: "32%",
                background: grey[900],
                border: "1px solid " + grey[800]
            }}>
                <h1 style={{fontSize: "24px", paddingBottom: "10px"}}>{this.props.title}</h1>
                <FormControlLabel
                    control={<Checkbox checked={this.state.Value} onChange={this.onChange} sx={{
                        color: "white",
                        "&.Mui-checked": {color: "white"},
                    }}/>}
                    label={<span style={{userSelect: "none", fontFamily: InterFont.style.fontFamily}}>
                        Aktivován
                    </span>}
                />
                <div>
                    <p>Kdy má flaggovat veškeré mentiony?</p>
                    <p style={{fontSize: "12px", color: "#ffffff80", paddingBottom: "15px"}}>Veškeré (boty či membery),
                        1 flag = 1 označení. 0 pokud nic.</p>
                    <p style={{paddingBottom: "5px", fontSize: "12px", color: "white"}}>Zadej počet flagů:</p>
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
                        type="number"
                    />
                </div>
                <div style={{paddingTop: "20px"}}>
                    <p>Kdy má flaggovat mentiony uživatelů?</p>
                    <p style={{fontSize: "12px", color: "#ffffff80", paddingBottom: "15px"}}>Pouze membery, 1 flag = 1
                        označení. 0 pokud nic.</p>
                    <p style={{paddingBottom: "5px", fontSize: "12px", color: "white"}}>Zadej počet flagů:</p>
                    <DashboardInputComponent type="number" setState={() => {
                    }}/>
                </div>
            </Box>
        );
    }
}

interface DashboardSelectableConfigurationQuestionProps {
    question: string;
}

interface DashboardSelectableConfigurationQuestionState {
    Response: any;
}

export class DashboardSelectableConfigurationQuestion extends React.Component<DashboardSelectableConfigurationQuestionProps, DashboardSelectableConfigurationQuestionState> {
    constructor(props: DashboardSelectableConfigurationQuestionProps) {
        super(props);
        this.state = {
            Response: {},
        };
    }

    render() {
        return (
            <div>
                <h1 style={{fontSize: "20px"}}>{this.props.question}</h1>
                <FormControl sx={{m: 1, minWidth: 120}}>
                    <Select displayEmpty>
                        <MenuItem value={10}>Ten</MenuItem>
                        <MenuItem value={20}>Twenty</MenuItem>
                        <MenuItem value={30}>Thirty</MenuItem>
                    </Select>
                </FormControl>
            </div>
        );
    }
}