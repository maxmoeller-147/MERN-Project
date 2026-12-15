
import { createContext, useEffect, useState } from "react";
import api from "../api";

export const RoomDataContext = createContext();

export function RoomDataProvider({ children }) {
  const [rooms, setRooms] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;

    const fetchRoomList = async () => {
      try {
        const response = await api.get("/rooms");

        if (!Array.isArray(response.data)) {
          throw new Error("Invalid room list");
        }

        if (isActive) {
          setRooms(response.data);
        }
      } catch (error) {
        if (isActive) {
          setError("Unable to load your conversations.");
        }

        console.error(error);
      } finally {
        if (isActive) {
          setIsLoading(false);
        }
      }
    };

    fetchRoomList();

    return () => {
      isActive = false;
    };
  }, []);

  return (
    <RoomDataContext.Provider
      value={{ rooms, isLoading, error }}
    >
      {children}
    </RoomDataContext.Provider>
  );
}
