import { useState } from "react";
import { AppShell, PageHeader } from "../components/AppShell";
import { useHotel } from "../data/hotel-store";


export default function Clients() {
  const { clients, setClients, reservations } = useHotel();
  const [q, setQ] = useState("");
  const [form, setForm] = useState({ name: "", email: "", phone: "", country: "" });
  const list = clients.filter((c) => (c.name + c.email).toLowerCase().includes(q.toLowerCase()));
  const add = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name) return;
    setClients((cs) => [...cs, { id: "c" + (cs.length + 1) + form.name, ...form }]);
    setForm({ name: "", email: "", phone: "", country: "" });
  };
  return (
    <AppShell>
      <PageHeader title="Clients" subtitle={`${clients.length} clients enregistrés`} />
      <input className="field mb-6 max-w-sm" placeholder="Rechercher un client…" value={q} onChange={(e) => setQ(e.target.value)} />
      <div className="overflow-x-auto rounded-xl border bg-card shadow-card">
        <table className="w-full text-sm">
          <thead className="bg-muted text-left text-muted-foreground">
            <tr><th className="p-3">Nom</th><th className="p-3">Email</th><th className="p-3">Téléphone</th><th className="p-3">Pays</th><th className="p-3">Séjours</th></tr>
          </thead>
          <tbody className="divide-y">
            {list.map((c) => (
              <tr key={c.id}>
                <td className="p-3 font-medium">{c.name}</td><td className="p-3">{c.email}</td><td className="p-3">{c.phone}</td><td className="p-3">{c.country}</td>
                <td className="p-3">{reservations.filter((r) => r.clientId === c.id && r.status !== "annulée").length}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <form onSubmit={add} className="mt-10 grid gap-3 rounded-xl border bg-card p-6 shadow-card sm:grid-cols-5 sm:items-end">
        <h2 className="font-display text-xl sm:col-span-5">Nouveau client</h2>
        <label className="text-sm">Nom<input className="field" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} /></label>
        <label className="text-sm">Email<input className="field" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
        <label className="text-sm">Téléphone<input className="field" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} /></label>
        <label className="text-sm">Pays<input className="field" value={form.country} onChange={(e) => setForm({ ...form, country: e.target.value })} /></label>
        <button className="btn-primary">Ajouter</button>
      </form>
    </AppShell>
  );
}
