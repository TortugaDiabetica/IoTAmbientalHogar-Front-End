import { useEffect, useState } from "react";
import { getSensorData } from "../services/api";
import { useSocket } from "../hooks/useSocket";
import SensorCard from "../components/SensorCard";
import SensorChart from "../components/SensorChart";
import type { SensorData } from "../types/SensorData";

export default function Dashboard() {
    const [data, setData] = useState<SensorData[]>([]);

    // REST (histórico)
    useEffect(() => {
        getSensorData().then(setData);
    }, []);

    // WebSocket (tiempo real)
    useSocket((newData) => {
        setData((prev) => [newData, ...prev].slice(0, 50));
    });

    const latest = data[0];

    return (
        <div className="min-h-screen bg-gray-100 p-6">
            <h1 className="text-3xl font-bold mb-6">Dashboard IoT 🌱</h1>

            {latest && (
                <div className="mb-6">
                    <SensorCard data={latest} />
                </div>
            )}

            <SensorChart data={data} />
        </div>
    );
}
