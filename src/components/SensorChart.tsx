import { Line } from "react-chartjs-2";
import type { SensorData } from "../types/SensorData";
import {
    Chart as ChartJS,
    LineElement,
    CategoryScale,
    LinearScale,
    PointElement,
} from "chart.js";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement);

interface Props {
    data: SensorData[];
}

export default function SensorChart({ data }: Props) {
    const chartData = {
        labels: data.map((d) => new Date(d.createdAt).toLocaleTimeString()),
        datasets: [
            {
                label: "Temperatura",
                data: data.map((d) => d.temperatura),
                borderColor: "red",
            },
            {
                label: "Humedad",
                data: data.map((d) => d.humedad),
                borderColor: "blue",
            },
        ],
    };

    return (
        <div className="bg-white p-4 rounded-2xl shadow-lg">
            <Line data={chartData} />
        </div>
    );
}
