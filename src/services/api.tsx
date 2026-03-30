import type { SensorData } from "../types/SensorData";

export const getSensorData = async (): Promise<SensorData[]> => {
    const res = await fetch("http://localhost:3000/sensor");
    return res.json();
};
