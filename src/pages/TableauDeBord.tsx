import { Link } from "react-router-dom";
import { AppShell, PageHeader, StatusBadge } from "../components/AppShell";
import { useHotel } from "../data/hotel-store";
import { BASE_DATE, addDays, formatDate, isRoomFree } from "../data/hotel-data";


export default function TableauDeBord() {
  const { rooms, clients, reservations } = useHotel();
  const today = BASE_DATE;
  const free = rooms.filter((r) => r.status === "disponible" && isRoomFree(r.id, today, addDays(today, 1), reservations)).length;
  const occupied = rooms.length - free - rooms.filter((r) => r.status === "maintenance").length;
  const rate = Math.round((occupied / rooms.length) * 100);
  const arrivals = reservations.filter((r) => r.status !== "annulée" && r.start >= today).sort((a, b) => a.start.localeCompare(b.start)).slice(0, 5);
  const stats = [
    { label: "Chambres libres ce soir", value: free },
    { label: "Taux d'occupation", value: `${rate}%` },
    { label: "Réservations actives", value: reservations.filter((r) => r.status !== "annulée").length },
    { label: "Clients enregistrés", value: clients.length },
  ];
  return (
    <AppShell>
      <PageHeader title="Bonsoir, la réception" subtitle={`Situation au ${formatDate(today)} 2026`} />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {stats.map((s) => (
          <div key={s.label} className="rounded-xl border bg-card p-5 shadow-card">
            <p className="text-sm text-muted-foreground">{s.label}</p>
            <p className="mt-2 font-display text-4xl text-primary">{s.value}</p>
          </div>
        ))}
      </div>
      <section className="mt-10 rounded-xl border bg-card p-6 shadow-card">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="font-display text-xl">Prochaines arrivées</h2>
          <Link to="/reservations" className="text-sm text-primary hover:underline">Tout voir</Link>
        </div>
        <ul className="divide-y">
          {arrivals.map((r) => {
            const c = clients.find((x) => x.id === r.clientId);
            const room = rooms.find((x) => x.id === r.roomId);
            return (
              <li key={r.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 py-3">
                <div className="min-w-0">
                  <p className="truncate font-medium">{c?.name}</p>
                  <p className="text-sm text-muted-foreground">Chambre {room?.number} · {formatDate(r.start)} → {formatDate(r.end)}</p>
                </div>
                <StatusBadge status={r.status} />
              </li>
            );
          })}
        </ul>
      </section>
    </AppShell>
  );
}
