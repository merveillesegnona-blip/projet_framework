import { NavLink } from "react-router-dom";
import { BedDouble, CalendarRange, LayoutDashboard, Users, CalendarCheck } from "lucide-react";
import type { ReactNode } from "react";

const nav = [
  { to: "/", label: "Tableau de bord", icon: LayoutDashboard },
  { to: "/chambres", label: "Chambres", icon: BedDouble },
  { to: "/clients", label: "Clients", icon: Users },
  { to: "/reservations", label: "Réservations", icon: CalendarCheck },
  { to: "/planning", label: "Planning", icon: CalendarRange },
] as const;

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen md:grid md:grid-cols-[240px_minmax(0,1fr)]">
      <aside className="bg-sidebar text-sidebar-foreground md:min-h-screen">
        <div className="px-6 py-6">
          <p className="font-display text-2xl">Maison Azur</p>
          <p className="text-xs uppercase tracking-[0.2em] text-sidebar-primary">Gestion hôtelière</p>
        </div>
        <nav className="flex gap-1 overflow-x-auto px-3 pb-4 md:flex-col">
          {nav.map(({ to, label, icon: Icon }) => (
            <NavLink key={to} to={to} end={to === "/"}
              className={({ isActive }) => `flex shrink-0 items-center gap-3 rounded-md px-3 py-2 text-sm transition-colors hover:bg-sidebar-accent ${isActive ? "bg-sidebar-accent text-sidebar-primary font-medium" : ""}`}>
              <Icon className="h-4 w-4" />{label}
            </NavLink>
          ))}
        </nav>
      </aside>
      <main className="min-w-0 p-6 md:p-10">{children}</main>
    </div>
  );
}

export function PageHeader({ title, subtitle, action }: { title: string; subtitle: string; action?: ReactNode }) {
  return (
    <div className="mb-8 grid grid-cols-[minmax(0,1fr)_auto] items-end gap-4">
      <div className="min-w-0">
        <h1 className="font-display text-3xl md:text-4xl">{title}</h1>
        <p className="mt-1 text-muted-foreground">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

export function StatusBadge({ status }: { status: string }) {
  const cls =
    status === "confirmée" || status === "disponible" || status === "libre"
      ? "bg-success/15 text-success"
      : status === "en attente" || status === "occupée"
        ? "bg-warning/20 text-warning-foreground"
        : "bg-destructive/15 text-destructive";
  return <span className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium capitalize ${cls}`}>{status}</span>;
}
