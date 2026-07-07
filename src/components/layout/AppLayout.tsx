import {
  Bell,
  Building2,
  ChartSpline,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Map,
  RadioTower,
  Search,
  Settings,
  Siren,
} from "lucide-react";
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";
import { cn } from "../../utils/cn";
import { Input } from "../ui/Input";

const navItems = [
  { label: "Dashboard", path: "/", icon: Gauge },
  { label: "Urban Map", path: "/urban-map", icon: Map },
  { label: "Sensors", path: "/sensors", icon: RadioTower },
  { label: "Reports", path: "/reports", icon: Siren },
  { label: "Analytics", path: "/analytics", icon: ChartSpline },
  { label: "Districts", path: "/districts", icon: Building2 },
  { label: "Settings", path: "/settings", icon: Settings },
];

export function AppLayout() {
  const [isCollapsed, setIsCollapsed] = useState(false);

  return (
    <div className="min-h-screen bg-[linear-gradient(rgba(24,24,27,0.045)_1px,transparent_1px),linear-gradient(90deg,rgba(24,24,27,0.045)_1px,transparent_1px),radial-gradient(circle_at_top,rgba(255,255,255,0.94),rgba(244,244,245,0.78)_45%,rgba(229,231,235,0.88))] bg-[size:90px_90px,90px_90px,100%_100%] text-zinc-900">
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden border-r border-white/70 bg-white/34 text-zinc-950 shadow-[18px_0_80px_rgba(24,24,27,0.14)] backdrop-blur-[34px] transition-all duration-300 lg:block",
          isCollapsed ? "w-20" : "w-64",
        )}
      >
        <button
          type="button"
          aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          onClick={() => setIsCollapsed((value) => !value)}
          className="absolute -right-4 top-1/2 z-40 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full border border-white/80 bg-white/62 text-zinc-800 shadow-[0_14px_38px_rgba(24,24,27,0.18)] backdrop-blur-2xl transition hover:bg-white/85"
        >
          {isCollapsed ? <ChevronRight className="h-4 w-4" /> : <ChevronLeft className="h-4 w-4" />}
        </button>
        <div className={cn("flex h-full flex-col p-4 transition-all", isCollapsed && "items-center px-3")}>
          <div className={cn("mb-7 flex items-center gap-3", isCollapsed && "justify-center")}>
            <div className="grid h-10 w-10 place-items-center rounded-2xl bg-zinc-950 text-white shadow-lg shadow-zinc-950/20">
              <Building2 className="h-6 w-6" />
            </div>
            <div className={cn("transition-all", isCollapsed && "hidden")}>
              <p className="text-sm font-semibold text-zinc-500">Bandung Urban</p>
              <p className="text-lg font-bold leading-tight">Intelligence</p>
            </div>
          </div>
          <nav className="w-full space-y-1">
            {navItems.map((item) => (
              <NavLink
                key={item.path}
                to={item.path}
                end={item.path === "/"}
                title={isCollapsed ? item.label : undefined}
                className={({ isActive }) =>
                  cn(
                    "flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-semibold text-zinc-600 transition hover:bg-white/55 hover:text-zinc-950",
                    isCollapsed && "justify-center px-0",
                    isActive && "bg-zinc-950 text-white shadow-lg shadow-zinc-950/14 hover:bg-zinc-950 hover:text-white",
                  )
                }
              >
                <item.icon className="h-5 w-5" />
                <span className={cn(isCollapsed && "hidden")}>{item.label}</span>
              </NavLink>
            ))}
          </nav>
          <div
            className={cn(
              "mt-auto rounded-2xl border border-white/75 bg-white/42 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.7),0_18px_55px_rgba(24,24,27,0.1)] backdrop-blur-2xl transition-all",
              isCollapsed && "hidden",
            )}
          >
            <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">Live Ops</p>
            <p className="mt-2 text-sm text-zinc-700">Bandung command layer connected to mock API services.</p>
          </div>
        </div>
      </aside>
      <div className={cn("transition-all duration-300", isCollapsed ? "lg:pl-20" : "lg:pl-64")}>
        <header className="sticky top-0 z-20 px-4 pt-4 lg:px-6">
          <div
            className={cn(
              "mx-auto flex h-14 items-center gap-3 rounded-[28px] border border-white/75 bg-white/34 px-4 shadow-[0_18px_70px_rgba(24,24,27,0.12),inset_0_1px_0_rgba(255,255,255,0.8)] backdrop-blur-[32px] transition-[width,max-width,transform] duration-500 ease-out",
              isCollapsed
                ? "w-[min(1280px,calc(100vw-9rem))] max-w-[1280px]"
                : "w-[min(1120px,calc(100vw-22rem))] max-w-[1120px]",
            )}
          >
            <div className="relative min-w-[320px] flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <Input className="border-transparent !bg-transparent pl-9 shadow-none backdrop-blur-none focus:!bg-white/28" placeholder="Search lokasi, kecamatan, sensor..." />
            </div>
            <Input className="hidden w-40 border-transparent !bg-transparent shadow-none backdrop-blur-none focus:!bg-white/28 md:block" type="date" defaultValue="2026-07-06" />
            <button className="grid h-10 w-10 place-items-center rounded-full border border-white/70 bg-white/30 text-zinc-600 shadow-[inset_0_1px_0_rgba(255,255,255,0.68)] backdrop-blur-2xl transition hover:bg-white/60">
              <Bell className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-3 rounded-[24px] border border-white/70 bg-white/30 px-3 py-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.68)] backdrop-blur-2xl">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-zinc-950 text-xs font-bold text-white">
                BI
              </div>
              <div className="hidden md:block">
                <p className="text-sm font-bold leading-none">Urban Analyst</p>
                <p className="mt-1 text-xs text-zinc-500">Smart City Ops</p>
              </div>
            </div>
          </div>
        </header>
        <main className="p-4 lg:p-6 lg:pt-4">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
