import { useState } from "react";
import { AppShell, PageHeader, StatusBadge } from "../components/AppShell";
import { useHotel } from "../data/hotel-store";
import type { RoomType } from "../data/hotel-data";


const types: RoomType[] = ["Simple", "Double", "Suite", "Familiale"];

export default function Chambres() {
  const { rooms, setRooms } = useHotel();
  const [filter, setFilter] = useState<string>("Toutes");
  const [form, setForm] = useState({ number: "", type: "Double" as RoomType, price: "120" });
  const list = filter === "Toutes" ? rooms : rooms.filter((r) => r.type === filter);
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.number) return;
    setRooms((rs) => [...rs, { id: "r" + (rs.length + 1) + form.number, number: form.number, type: form.type,
      floor: Number(form.number[0] ?? 1), price: Number(form.price), capacity: form.type === "Familiale" ? 4 : form.type === "Simple" ? 1 : 2, status: "disponible" }]);
    setForm({ ...form, number: "" });
  };
  return (
    <AppShell>
      <PageHeader title="Chambres" subtitle={`${rooms.length} chambres sur 3 étages`} />
      <div className="mb-6 flex flex-wrap gap-2">
        {["Toutes", ...types].map((t) => (
          <button key={t} onClick={() => setFilter(t)}
            className={`rounded-full border px-4 py-1.5 text-sm ${filter === t ? "border-primary bg-primary text-primary-foreground" : "bg-card hover:bg-accent"}`}>{t}</button>
        ))}
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {list.map((r) => (
          <div key={r.id} className="rounded-xl border bg-card p-5 shadow-card">
            <div className="flex items-start justify-between">
              <p className="font-display text-3xl">{r.number}</p>
              <StatusBadge status={r.status} />
            </div>
            <p className="mt-1 text-sm text-muted-foreground">{r.type} · {r.capacity} pers. · Étage {r.floor}</p>
            <div className="mt-4 flex items-center justify-between">
              <p><span className="font-semibold text-primary">{r.price} €</span><span className="text-sm text-muted-foreground"> / nuit</span></p>
              <button className="text-xs text-muted-foreground underline hover:text-foreground"
                onClick={() => setRooms((rs) => rs.map((x) => x.id === r.id ? { ...x, status: x.status === "disponible" ? "maintenance" : "disponible" } : x))}>
                {r.status === "disponible" ? "Mettre en maintenance" : "Remettre en service"}
              </button>
            </div>
          </div>
        ))}
      </div>
      <form onSubmit={add} className="mt-10 grid gap-3 rounded-xl border bg-card p-6 shadow-card sm:grid-cols-4 sm:items-end">
        <h2 className="font-display text-xl sm:col-span-4">Ajouter une chambre</h2>
        <label className="text-sm">Numéro<input className="field" value={form.number}   placeholder="204" /></label>
        <label className="text-sm">Type<select className="field" value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value as RoomType })}>{types.map((t) => <option key={t}>{t}</option>)}</select></label>
        <label className="text-sm">Prix / nuit (Fcfa)<input type="number" className="field" value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} /></label>
        <button className="btn-primary">Ajouter</button>
      </form>
    </AppShell>
  );
}
