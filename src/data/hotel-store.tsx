import { createContext, useContext, useState, type ReactNode } from "react";
import { clients as c0, reservations as r0, rooms as rm0, type Client, type Reservation, type Room } from "./hotel-data";

interface Store {
  rooms: Room[]; clients: Client[]; reservations: Reservation[];
  setRooms: (f: (r: Room[]) => Room[]) => void;
  setClients: (f: (c: Client[]) => Client[]) => void;
  setReservations: (f: (r: Reservation[]) => Reservation[]) => void;
}
const Ctx = createContext<Store | null>(null);

export function HotelProvider({ children }: { children: ReactNode }) {
  const [rooms, setRooms] = useState(rm0);
  const [clients, setClients] = useState(c0);
  const [reservations, setReservations] = useState(r0);
  return <Ctx.Provider value={{ rooms, clients, reservations, setRooms, setClients, setReservations }}>{children}</Ctx.Provider>;
}

export function useHotel() {
  const s = useContext(Ctx);
  if (!s) throw new Error("useHotel outside HotelProvider");
  return s;
}
