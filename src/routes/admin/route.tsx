import { createFileRoute, Outlet, Link, Navigate, useRouterState } from "@tanstack/react-router";
import { Loader2, LayoutDashboard, Users, MessagesSquare, Landmark, HelpCircle, Sprout, MessageSquareHeart, LogOut, ShieldCheck } from "lucide-react";
import { useAuth } from "@/lib/auth";

export const Route = createFileRoute("/admin")({
  component: AdminLayout,
});

type NavItem = { to: string; label: string; icon: typeof LayoutDashboard; exact?: boolean };
const NAV: NavItem[] = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, exact: true },
  { to: "/admin/users", label: "Users", icon: Users },
  { to: "/admin/chats", label: "Chat History", icon: MessagesSquare },
  { to: "/admin/schemes", label: "Schemes", icon: Landmark },
  { to: "/admin/faqs", label: "FAQs", icon: HelpCircle },
  { to: "/admin/tips", label: "Farming Tips", icon: Sprout },
  { to: "/admin/feedback", label: "Feedback", icon: MessageSquareHeart },
];

function AdminLayout() {
  const { user, loading, isAdmin, signOut, profile } = useAuth();
  const pathname = useRouterState({ select: (s) => s.location.pathname });

  // Bypass gate on /admin/login itself, otherwise we infinite-redirect.
  if (pathname === "/admin/login") return <Outlet />;

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950">
        <Loader2 className="h-8 w-8 animate-spin text-indigo-400" />
      </div>
    );
  }

  if (!user) return <Navigate to="/admin/login" />;
  if (!isAdmin) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-950 px-4 text-center text-slate-100">
        <div className="max-w-sm">
          <ShieldCheck className="mx-auto mb-3 h-10 w-10 text-red-400" />
          <h1 className="text-xl font-bold">Access denied</h1>
          <p className="mt-2 text-sm text-slate-400">
            Your account is not an admin. Sign out and use the admin credentials.
          </p>
          <button
            onClick={() => signOut()}
            className="mt-4 rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-500"
          >
            Sign out
          </button>
          <Link to="/" className="ml-2 text-sm text-slate-400 hover:text-slate-200">Back to app</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex min-h-screen bg-slate-950 text-slate-100">
      <aside className="hidden w-64 flex-col border-r border-slate-800 bg-slate-900 p-4 md:flex">
        <div className="mb-6 flex items-center gap-2 px-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-600">
            <ShieldCheck className="h-5 w-5" />
          </span>
          <div>
            <p className="text-sm font-bold">KrishiMitra</p>
            <p className="text-xs text-slate-400">Admin Panel</p>
          </div>
        </div>
        <nav className="flex-1 space-y-1">
          {NAV.map(({ to, label, icon: Icon, exact }) => {
            const active = exact ? pathname === to : pathname.startsWith(to);
            return (
              <Link
                key={to}
                to={to as any}
                className={`flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition ${
                  active
                    ? "bg-indigo-600 text-white"
                    : "text-slate-300 hover:bg-slate-800 hover:text-white"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            );
          })}
        </nav>
        <div className="mt-4 border-t border-slate-800 pt-4">
          <p className="px-3 text-xs text-slate-500">Signed in as</p>
          <p className="truncate px-3 text-sm font-semibold">{profile?.full_name || user.email}</p>
          <button
            onClick={() => signOut()}
            className="mt-2 flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-slate-300 hover:bg-slate-800 hover:text-white"
          >
            <LogOut className="h-4 w-4" /> Sign out
          </button>
        </div>
      </aside>

      {/* mobile top nav */}
      <div className="md:hidden fixed top-0 inset-x-0 z-30 border-b border-slate-800 bg-slate-900 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="h-5 w-5 text-indigo-400" />
          <span className="font-bold">Admin</span>
        </div>
        <button onClick={() => signOut()} className="text-sm text-slate-300">Sign out</button>
      </div>

      <main className="flex-1 overflow-x-hidden pt-14 md:pt-0">
        {/* mobile nav strip */}
        <div className="md:hidden flex gap-1 overflow-x-auto border-b border-slate-800 bg-slate-900 px-2 py-2">
          {NAV.map(({ to, label, icon: Icon, exact }) => {
            const active = exact ? pathname === to : pathname.startsWith(to);
            return (
              <Link
                key={to}
                to={to as any}
                className={`flex shrink-0 items-center gap-1.5 rounded-md px-3 py-1.5 text-xs font-medium ${
                  active ? "bg-indigo-600 text-white" : "text-slate-300"
                }`}
              >
                <Icon className="h-3.5 w-3.5" /> {label}
              </Link>
            );
          })}
        </div>
        <div className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </div>
      </main>
    </div>
  );
}
