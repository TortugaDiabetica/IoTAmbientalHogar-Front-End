import type { SensorData } from "../types/SensorData";

interface Props {
    data: SensorData;
}

export default function SensorCard({ data }: Props) {
    return (
        <div className="bg-white shadow-lg rounded-2xl p-4 flex gap-6">
            <div>
                <p className="text-gray-500 text-sm">Temperatura</p>
                <h2 className="text-2xl font-bold text-red-500">
                    {data.temperatura}°C
                </h2>
            </div>

            <div>
                <p className="text-gray-500 text-sm">Humedad</p>
                <h2 className="text-2xl font-bold text-blue-500">
                    {data.humedad}%
                </h2>
            </div>
        </div>
    );
}
