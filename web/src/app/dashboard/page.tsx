"use client"
import DashboardPage from "@/app/dashboard/pages/DashboardPage";

import {Inter} from "next/font/google";
const inter = Inter({
    subsets: ["latin"],
    weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

export default function handler() {
    return (
        <DashboardPage/>
    )
}



