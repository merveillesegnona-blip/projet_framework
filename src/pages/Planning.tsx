import { useState } from "react";
import { AppShell, PageHeader } from "../components/AppShell";
import { useHotel } from "../data/hotel-store";
import { BASE_DATE, addDays } from "../data/hotel-data";


const DAYS = 14;

export default function Planning() {
  const { rooms, clients, reservations } = useHotel();
  const [from, setFrom] = useState(BASE_DATE);
  const days = Array.from({ length: DAYS }, (_, i) => addDays(from, i));
  return (
    <AppShell>
      <PageHeader title="Planning" subtitle="Disponibilités des chambres sur deux semaines"
        action={<div className="flex gap-2">
          <button className="btn-outline" onClick={() => setFrom(addDays(from, -7))}>← Semaine</button>
          <button className="btn-outline" onClick={() => setFrom(addDays(from, 7))}>Semaine →</button>
        </div>} />
      <div className="mb-4 flex flex-wrap gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-2"><i className="h-3 w-3 rounded bg-primary" />Confirmée</span>
        <span className="flex items-center gap-2"><i className="h-3 w-3 rounded bg-warning" />En attente</span>
        <span className="flex items-center gap-2"><i className="h-3 w-3 rounded bg-muted" />Maintenance</span>
        <span className="flex items-center gap-2"><i className="h-3 w-3 rounded border bg-card" />Libre</span>
      </div>
      <div className="overflow-x-auto rounded-xl border bg-card shadow-card">
        <div className="grid min-w-900px" style={{ gridTemplateColumns: `120px repeat(${DAYS}, minmax(0,1fr))` }}>
          <div className="border-b bg-muted p-2 text-xs text-muted-foreground">Chambre</div>
          {days.map((d) => {
            const dt = new Date(d + "T00:00:00Z");
            return <div key={d} className="border-b border-l bg-muted p-2 text-center text-xs">
              <div className="text-muted-foreground">{dt.toLocaleDateString("fr-FR", { weekday: "short", timeZone: "UTC" })}</div>
              <div className="font-semibold">{dt.getUTCDate()}</div>
            </div>;
          })}
          {rooms.map((room) => (
            <div key={room.id} className="contents">
              <div className="border-b p-2 text-sm"><span className="font-semibold">{room.number}</span> <span className="text-muted-foreground">{room.type}</span></div>
              {days.map((d) => {
                const r = reservations.find((x) => x.roomId === room.id && x.status !== "annulée" && x.start <= d && d < x.end);
                const isStart = r && (r.start === d || d === from);
                const cls = room.status === "maintenance" ? "bg-muted" : r ? (r.status === "confirmée" ? "bg-primary text-primary-foreground" : "bg-warning text-warning-foreground") : "";
                return <div key={d} className={`h-12 truncate border-b border-l px-1 text-[11px] leading-3rem ${cls}`}
                  title={r ? clients.find((c) => c.id === r.clientId)?.name : "Libre"}>
                  {isStart ? clients.find((c) => c.id === r.clientId)?.name.split(" ")[0] : ""}
                </div>;
              })}
            </div>
          ))}
        </div>
      </div>
    </AppShell>
  );
}
