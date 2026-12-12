export type RoomType = "Simple" | "Double" | "Suite" | "Familiale";
export type RoomStatus = "disponible" | "maintenance";
export interface Room { id: string; number: string; type: RoomType; floor: number; price: number; capacity: number; status: RoomStatus }
export interface Client { id: string; name: string; email: string; phone: string; country: string }
export type ResaStatus = "confirmée" | "en attente" | "annulée";
export interface Reservation { id: string; roomId: string; clientId: string; start: string; end: string; status: ResaStatus }

export const BASE_DATE = "2026-12-01";

export const rooms: Room[] = [
  { id: "r1", number: "101", type: "Simple", floor: 1, price: 85, capacity: 1, status: "disponible" },
  { id: "r2", number: "102", type: "Double", floor: 1, price: 120, capacity: 2, status: "disponible" },
  { id: "r3", number: "103", type: "Double", floor: 1, price: 120, capacity: 2, status: "maintenance" },
  { id: "r4", number: "201", type: "Familiale", floor: 2, price: 180, capacity: 4, status: "disponible" },
  { id: "r5", number: "202", type: "Double", floor: 2, price: 130, capacity: 2, status: "disponible" },
  { id: "r6", number: "203", type: "Simple", floor: 2, price: 90, capacity: 1, status: "disponible" },
  { id: "r7", number: "301", type: "Suite", floor: 3, price: 320, capacity: 2, status: "disponible" },
  { id: "r8", number: "302", type: "Suite", floor: 3, price: 350, capacity: 3, status: "disponible" },
];

export const clients: Client[] = [
  { id: "c1", name: "Amélie Durand", email: "amelie.durand@mail.fr", phone: "+33 6 12 34 56 78", country: "France" },
  { id: "c2", name: "Koffi Mensah", email: "k.mensah@mail.com", phone: "+229 97 00 11 22", country: "Bénin" },
  { id: "c3", name: "Lucas Martin", email: "lucas.martin@mail.fr", phone: "+33 7 88 99 00 11", country: "France" },
  { id: "c4", name: "Sofia Rossi", email: "sofia.rossi@mail.it", phone: "+39 333 444 5555", country: "Italie" },
  { id: "c5", name: "Fatou Diallo", email: "fatou.diallo@mail.sn", phone: "+221 77 123 45 67", country: "Sénégal" },
  { id: "c6", name: "James Carter", email: "j.carter@mail.co.uk", phone: "+44 7700 900123", country: "Royaume-Uni" },
];

export const reservations: Reservation[] = [
  { id: "b1", roomId: "r1", clientId: "c1", start: "2026-12-01", end: "2026-12-04", status: "confirmée" },
  { id: "b2", roomId: "r2", clientId: "c2", start: "2026-12-02", end: "2026-12-07", status: "confirmée" },
  { id: "b3", roomId: "r4", clientId: "c3", start: "2026-12-05", end: "2026-12-09", status: "en attente" },
  { id: "b4", roomId: "r7", clientId: "c4", start: "2026-12-01", end: "2026-12-03", status: "confirmée" },
  { id: "b5", roomId: "r8", clientId: "c6", start: "2026-12-08", end: "2026-12-13", status: "confirmée" },
  { id: "b6", roomId: "r5", clientId: "c5", start: "2026-12-10", end: "2026-12-12", status: "en attente" },
  { id: "b7", roomId: "r6", clientId: "c1", start: "2026-12-06", end: "2026-12-08", status: "annulée" },
];


export function overlaps(aStart: string, aEnd: string, bStart: string, bEnd: string) {
  return aStart < bEnd && bStart < aEnd;
}

export function isRoomFree(roomId: string, start: string, end: string, list: Reservation[], ignoreId?: string) {
  return !list.some(
    (r) => r.roomId === roomId && r.status !== "annulée" && r.id !== ignoreId && overlaps(start, end, r.start, r.end),
  );
}

export function addDays(iso: string, n: number) {
  const d = new Date(iso + "T00:00:00Z");
  d.setUTCDate(d.getUTCDate() + n);
  return d.toISOString().slice(0, 10);
}

export function nights(start: string, end: string) {
  return Math.round((Date.parse(end) - Date.parse(start)) / 86400000);
}

export function formatDate(iso: string) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("fr-FR", { day: "2-digit", month: "short", timeZone: "UTC" });
}
