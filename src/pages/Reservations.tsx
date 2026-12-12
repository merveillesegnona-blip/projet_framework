import { useState } from "react";
import { AppShell, PageHeader, StatusBadge } from "../components/AppShell";
import { useHotel } from "../data/hotel-store";
import { BASE_DATE, addDays, formatDate, isRoomFree, nights, type ResaStatus } from "../data/hotel-data";


export default function Reservations() {
  const { rooms, clients, reservations, setReservations } = useHotel();
  const [start, setStart] = useState(BASE_DATE);
  const [end, setEnd] = useState(addDays(BASE_DATE, 2));
  const [clientId, setClientId] = useState(clients[0]?.id ?? "");
  const [roomId, setRoomId] = useState("");
  const validDates = end > start;
  const available = validDates ? rooms.filter((r) => r.status === "disponible" && isRoomFree(r.id, start, end, reservations)) : [];
  const setStatus = (id: string, status: ResaStatus) => setReservations((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));
  const book = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roomId || !clientId || !available.some((r) => r.id === roomId)) return;
    setReservations((rs) => [...rs, { id: "b" + (rs.length + 1) + roomId, roomId, clientId, start, end, status: "en attente" }]);
    setRoomId("");
  };
  return (
    <AppShell>
      <PageHeader title="Réservations" subtitle="Vérifiez les disponibilités et enregistrez un séjour" />
      <form onSubmit={book} className="mb-10 rounded-xl border bg-card p-6 shadow-card">
        <div className="grid gap-3 sm:grid-cols-3">
          <label className="text-sm">Arrivée<input type="date" className="field" value={start} onChange={(e) => setStart(e.target.value)} /></label>
          <label className="text-sm">Départ<input type="date" className="field" value={end} onChange={(e) => setEnd(e.target.value)} /></label>
          <label className="text-sm">Client<select className="field" value={clientId} onChange={(e) => setClientId(e.target.value)}>{clients.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></label>
        </div>
        <p className="mt-5 text-sm text-muted-foreground">
          {validDates ? `${available.length} chambre(s) disponible(s) pour ${nights(start, end)} nuit(s)` : "La date de départ doit être après l'arrivée."}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {available.map((r) => (
            <button type="button" key={r.id} onClick={() => setRoomId(r.id)}
              className={`rounded-lg border px-4 py-2 text-left text-sm ${roomId === r.id ? "border-primary bg-primary text-primary-foreground" : "hover:bg-accent"}`}>
              <span className="font-semibold">{r.number}</span> · {r.type} · {r.price * nights(start, end)} €
            </button>
          ))}
        </div>
        <button className="btn-primary mt-5" disabled={!roomId}>Réserver</button>
      </form>
      <div className="overflow-x-auto rounded-xl border bg-card shadow-card">
        <table className="w-full text-sm">
          <thead className="bg-muted text-left text-muted-foreground">
            <tr><th className="p-3">Client</th><th className="p-3">Chambre</th><th className="p-3">Séjour</th><th className="p-3">Montant</th><th className="p-3">Statut</th><th className="p-3">Actions</th></tr>
          </thead>
          <tbody className="divide-y">
            {[...reservations].sort((a, b) => a.start.localeCompare(b.start)).map((r) => {
              const room = rooms.find((x) => x.id === r.roomId);
              return (
                <tr key={r.id}>
                  <td className="p-3 font-medium">{clients.find((c) => c.id === r.clientId)?.name}</td>
                  <td className="p-3">{room?.number}</td>
                  <td className="p-3">{formatDate(r.start)} → {formatDate(r.end)}</td>
                  <td className="p-3">{(room?.price ?? 0) * nights(r.start, r.end)} €</td>
                  <td className="p-3"><StatusBadge status={r.status} /></td>
                  <td className="space-x-3 p-3 whitespace-nowrap">
                    {r.status === "en attente" && <button className="text-primary hover:underline" onClick={() => setStatus(r.id, "confirmée")}>Confirmer</button>}
                    {r.status !== "annulée" && <button className="text-destructive hover:underline" onClick={() => setStatus(r.id, "annulée")}>Annuler</button>}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
