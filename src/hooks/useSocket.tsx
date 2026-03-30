import { useEffect } from "react";
import { io, Socket } from "socket.io-client";
import type { SensorData } from "../types/SensorData";

export const useSocket = (onData: (data: SensorData) => void) => {
    useEffect(() => {
        const socket: Socket = io("http://localhost:3000");

        socket.on("sensor-data", onData);

        return () => {
            socket.disconnect();
        };
    }, []);
};
