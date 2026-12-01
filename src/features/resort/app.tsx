import { useState } from "react";
import { Link, useRouterState, useNavigate } from "@tanstack/react-router";
import { queryOptions, useQuery, useSuspenseQuery, useQueryClient } from "@tanstack/react-query";
import {
  LayoutDashboard,
  BedDouble,
  ReceiptText,
  Wallet,
  ChartNoAxesCombined,
  FileSpreadsheet,
  Settings as SettingsIcon,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Palmtree,
  Bell,
  ChevronDown,
  LogOut,
  ShieldCheck,
  CalendarDays,
  Banknote,
  ArrowUpRight,
  Search,
  Mountain,
} from "lucide-react";
import { format } from "date-fns";
import { Button } from "@/components/ui/button";
import { supabase } from "@/integrations/supabase/client";
import { toast } from "sonner";
import { getResortData } from "./data.functions";
import { emptyData, type ResortData } from "./accounting";
import { useOwner } from "./auth";
import { Dashboard } from "./dashboard";
import { BookingCalendar } from "./calendar";
import { Register } from "./registers";
import { Reports } from "./reports";
import { Settings } from "./settings";
import { EditorDialog, type Editor } from "./forms";
import { Initial } from "./ui";
import { ThemeToggle } from "./theme";
import { ExpenseNotepad } from "./notepad";
import { BookingEntry, ExpenseEntry, ExpenseCategories, Availability } from "./screens";
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuItem,
} from "@/components/ui/dropdown-menu";
export const resortQuery = queryOptions({
  queryKey: ["resort-data"],
  queryFn: () => getResortData(),
  staleTime: 30000,
});
const nav = [
  { label: "Dashboard", path: "/", icon: LayoutDashboard },
  { label: "Rooms & Bookings", path: "/reservations", icon: BedDouble },
  { label: "Daily Expense Notepad", path: "/notepad", icon: ReceiptText },
  { label: "Expenses", path: "/expenses", icon: Wallet },
  { label: "Reports", path: "/reports", icon: ChartNoAxesCombined },
] as const;
const roomNav = [
  { label: "Add Booking", path: "/booking" },
  { label: "All Bookings", path: "/reservations" },
  { label: "Room Availability", path: "/availability" },
  { label: "Booking Calendar", path: "/calendar" },
  { label: "Payment History", path: "/payments" },
] as const;
const expenseNav = [
  { label: "Add Expense", path: "/add-expense" },
  { label: "Expense History", path: "/expenses" },
  { label: "Expense Categories", path: "/expense-categories" },
  { label: "Daily Cash Closing", path: "/cash-closing" },
] as const;
const reportNav = [
  { label: "Analytics", path: "/reports" },
  { label: "Daily Report", path: "/daily-report" },
  { label: "Weekly Report", path: "/weekly-report" },
  { label: "Monthly Report", path: "/monthly-report" },
  { label: "Yearly Report", path: "/yearly-report" },
  { label: "Excel Export", path: "/export" },
] as const;
export function Home() {
  const { user, loading } = useOwner();
  const result = useQuery(resortQuery);
  return (
    <ResortApp
      page="dashboard"
      data={result.data ?? emptyData}
      loading={loading || result.isPending}
      error={result.error?.message}
    />
  );
}
export function ProtectedPage({ page }: { page: string }) {
  const { data } = useSuspenseQuery(resortQuery);
  return <ResortApp page={page} data={data} />;
}
function ResortApp({
  page,
  data,
  loading = false,
  error,
}: {
  page: string;
  data: ResortData;
  loading?: boolean;
  error?: string | undefined;
}) {
  const { user } = useOwner();
  const [collapsed, setCollapsed] = useState(false);
  const [mobile, setMobile] = useState(false);
  const [search, setSearch] = useState("");
  const [editor, setEditor] = useState<Editor | null>(null);
  const qc = useQueryClient();
  const navigate = useNavigate();
  const path = useRouterState({ select: (s) => s.location.pathname });
  const current =
    [
      ...nav,
      ...roomNav,
      ...expenseNav,
      ...reportNav,
      { label: "Settings", path: "/settings" },
    ].find((n) => n.path === path) ?? nav[0];
  async function refresh() {
    await qc.invalidateQueries({ queryKey: ["resort-data"] });
  }
  function edit(e: Editor) {
    if (!user) {
      toast.error("Your session has expired. Please sign in again.");
      void navigate({ to: "/auth" });
      return;
    }
    setEditor(e);
  }
  return (
    <div className={`resort-shell ${page === "dashboard" ? "dashboard-shell" : ""}`}>
      <div className={`drawer-shade ${mobile ? "open" : ""}`} onClick={() => setMobile(false)} />
      <aside
        className={`resort-sidebar ${collapsed ? "collapsed" : ""} ${mobile ? "mobile-open" : ""}`}
      >
        <div className="brand">
          <span className="brand-mark">
            {data.logoUrl ? (
              <img src={data.logoUrl} className="w-7 h-7 object-contain" alt="Resort logo" />
            ) : (
              <Mountain size={36} />
            )}
          </span>
          {!collapsed && (
            <div>
              <div className="brand-name">{data.resort?.resort_name ?? "Green Valley Resort"}</div>
              <div className="brand-caption">OWNER'S WORKSPACE</div>
            </div>
          )}
        </div>
        {!collapsed && <div className="nav-label">RESORT MANAGEMENT</div>}
        <nav className="resort-navigation">
          {nav.map((n) => {
            const children =
              n.path === "/reservations"
                ? roomNav
                : n.path === "/expenses"
                  ? expenseNav
                  : n.path === "/reports"
                    ? reportNav
                    : [];
            const active = path === n.path || children.some((c) => c.path === path);
            return (
              <div key={n.path}>
                <Button
                  asChild
                  variant="ghost"
                  className={`side-link justify-start ${active ? "active" : ""}`}
                  title={n.label}
                >
                  <Link to={n.path} onClick={() => setMobile(false)}>
                    <n.icon size={17} />
                    {!collapsed && n.label}
                  </Link>
                </Button>
                {!collapsed && children.length > 0 && active && (
                  <div className="side-subnav">
                    {children.map((c) => (
                      <Button
                        key={c.path}
                        asChild
                        variant="ghost"
                        className={`side-link ${path === c.path ? "active" : ""}`}
                      >
                        <Link to={c.path} onClick={() => setMobile(false)}>
                          {c.label}
                        </Link>
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            );
          })}
        </nav>
        <div className="sidebar-landscape" aria-hidden="true" />
        <div className="mt-auto pt-8">
          {!collapsed && (
            <div className="flex items-center gap-2 text-[9px] text-sidebar-muted px-3 mb-5">
              <ShieldCheck size={13} />
              Private & secure workspace
            </div>
          )}
          <div className="flex items-center gap-3 border-t border-sidebar-accent pt-5 px-2">
            <Initial name={data.profile?.full_name || "Resort Owner"} />
            {!collapsed && (
              <div className="flex-1 min-w-0">
                <p className="text-xs truncate">{data.profile?.full_name || "Resort Owner"}</p>
                <p className="text-[9px] text-sidebar-muted mt-1">Administrator</p>
              </div>
            )}
          </div>
        </div>
      </aside>
      <div className={`resort-main ${collapsed ? "collapsed" : ""}`}>
        <header className="resort-topbar">
          <div className="flex items-center gap-3">
            <Button
              size="icon"
              variant="ghost"
              className="hidden min-[801px]:inline-flex"
              aria-label="Toggle sidebar"
              onClick={() => setCollapsed(!collapsed)}
            >
              {collapsed ? <PanelLeftOpen /> : <PanelLeftClose />}
            </Button>
            <Button
              size="icon"
              variant="ghost"
              className="min-[801px]:hidden"
              aria-label="Open navigation"
              onClick={() => setMobile(!mobile)}
            >
              <Menu />
            </Button>
            <div className="workspace-search">
              <Search size={16} />
              <input
                aria-label="Search guests, bookings and rooms"
                placeholder="Search anything… (guests, bookings, rooms)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
              {search.trim() && (
                <div className="workspace-search-results">
                  {data.reservations
                    .filter((r) =>
                      `${r.guest_name} ${r.id} ${data.roomLinks
                        .filter((l) => l.reservation_id === r.id)
                        .map((l) => data.rooms.find((room) => room.id === l.room_id)?.room_number)
                        .join(" ")}`
                        .toLowerCase()
                        .includes(search.toLowerCase()),
                    )
                    .slice(0, 6)
                    .map((r) => (
                      <Button
                        variant="ghost"
                        key={r.id}
                        onClick={() => {
                          edit({ kind: "reservation", row: r });
                          setSearch("");
                        }}
                      >
                        {r.guest_name}
                        <small>{r.check_in_date}</small>
                      </Button>
                    ))}
                  {!data.reservations.some(
                    (r) =>
                      r.guest_name.toLowerCase().includes(search.toLowerCase()) ||
                      r.id.toLowerCase().includes(search.toLowerCase()) ||
                      data.roomLinks.some(
                        (l) =>
                          l.reservation_id === r.id &&
                          data.rooms
                            .find((room) => room.id === l.room_id)
                            ?.room_number.toLowerCase()
                            .includes(search.toLowerCase()),
                      ),
                  ) && <p>No matching bookings.</p>}
                </div>
              )}
            </div>
          </div>
          <div className="flex gap-5 items-center">
            <span className="hidden lg:flex items-center gap-2 text-[10px] text-muted-foreground">
              <CalendarDays size={13} />
              {format(new Date(), "dd MMM, yyyy")}
            </span>
            <ThemeToggle />
            <Button
              asChild
              variant="ghost"
              size="icon"
              title="Today's arrivals"
              aria-label="View reservations"
            >
              <Link to="/reservations">
                <Bell size={17} />
              </Link>
            </Button>
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="profile-trigger">
                  <Initial name={data.profile?.full_name || "Resort Owner"} />
                  <span className="hidden sm:inline">
                    {data.profile?.full_name || "Resort Owner"}
                  </span>
                  <ChevronDown size={12} />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuItem asChild>
                  <Link to="/settings">
                    <SettingsIcon />
                    Account settings
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuItem
                  onClick={async () => {
                    if (user) {
                      const r = await supabase.auth.signOut();
                      if (r.error) {
                        toast.error(r.error.message);
                        return;
                      }
                    }
                    await navigate({ to: "/auth" });
                  }}
                >
                  <LogOut />
                  {user ? "Logout" : "Sign in"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main className="resort-content">
          {error && (
            <div className="bg-secondary text-destructive p-4 rounded-md text-xs mb-4" role="alert">
              {error}
              <Button variant="link" onClick={refresh}>
                Try again
              </Button>
            </div>
          )}
          {loading && (
            <div className="text-xs text-muted-foreground mb-3" role="status">
              Loading your resort records…
            </div>
          )}
          {page === "booking" ? (
            <BookingEntry data={data} refresh={refresh} />
          ) : page === "add-expense" ? (
            <ExpenseEntry data={data} refresh={refresh} />
          ) : page === "expense-categories" ? (
            <ExpenseCategories data={data} />
          ) : page === "availability" ? (
            <Availability data={data} edit={edit} />
          ) : page === "notepad" ? (
            <ExpenseNotepad data={data} refresh={refresh} />
          ) : page === "dashboard" ? (
            <Dashboard data={data} edit={edit} signedIn={!!user} />
          ) : page === "calendar" ? (
            <BookingCalendar data={data} edit={edit} />
          ) : page === "reports" || page === "export" || page.endsWith("-report") ? (
            <Reports
              initialPeriod={
                page === "daily-report"
                  ? "Daily"
                  : page === "weekly-report"
                    ? "Weekly"
                    : page === "yearly-report"
                      ? "Yearly"
                      : "Monthly"
              }
              data={data}
              exportOnly={page === "export"}
              edit={edit}
            />
          ) : page === "settings" ? (
            <Settings data={data} refresh={refresh} />
          ) : (
            <Register
              kind={
                page === "cash-closing"
                  ? "closing"
                  : page === "payments"
                    ? "payments"
                    : page === "expenses"
                      ? "expenses"
                      : "reservations"
              }
              data={data}
              edit={edit}
              refresh={refresh}
            />
          )}
          <footer className="flex justify-between text-[9px] text-muted-foreground mt-7 pt-3">
            <span>
              © {new Date().getFullYear()} {data.resort?.resort_name ?? "Green Valley Resort"}
            </span>
            <span className="flex items-center gap-1">
              <ShieldCheck size={10} />
              Your business, kept private.
            </span>
          </footer>
        </main>
      </div>
      {editor && (
        <EditorDialog
          data={data}
          editor={editor}
          onClose={() => setEditor(null)}
          onSaved={refresh}
        />
      )}
    </div>
  );
}
