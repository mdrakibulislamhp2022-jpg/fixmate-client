"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { FaBars, FaHouse, FaRightFromBracket, FaXmark } from "react-icons/fa6";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { dashboardMenus } from "@/lib/dashboardMenu";
import { dashboardPath } from "@/lib/roles";
import Logo from "@/components/Logo";

const roleBadge = { customer: "badge-info", technician: "badge-warning", admin: "badge-error" };

function FullPageLoader() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-base-200">
      <span className="loading loading-spinner loading-lg text-primary" />
    </div>
  );
}

export default function DashboardShell({ children }) {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [open, setOpen] = useState(false);
  const user = session?.user;

  const roleMatch = pathname.match(/^\/dashboard\/(customer|technician|admin)(\/|$)/);
  const wrongRole = Boolean(user && roleMatch && roleMatch[1] !== user.role);

  useEffect(() => {
    if (isPending) return;
    if (!user) {
      router.replace(`/sign-in?callbackUrl=${encodeURIComponent(pathname)}`);
    } else if (wrongRole) {
      router.replace(dashboardPath(user.role));
    }
  }, [isPending, user, wrongRole, pathname, router]);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  if (isPending || !user || wrongRole) return <FullPageLoader />;

  const menu = dashboardMenus[user.role] || dashboardMenus.customer;
  const home = dashboardPath(user.role);
  const isActive = (href) => (href === home ? pathname === href : pathname.startsWith(href));

  const signOut = async () => {
    await authClient.signOut();
    toast.success("Signed out successfully");
    router.push("/");
    router.refresh();
  };

  return (
    <div className="min-h-screen bg-base-200">
      {open && <div className="fixed inset-0 z-30 bg-black/40 lg:hidden" onClick={() => setOpen(false)} />}

      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-64 flex-col border-r border-base-300 bg-base-100 transition-transform duration-200 lg:translate-x-0 ${open ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="flex h-16 items-center justify-between border-b border-base-300 px-4">
          <Logo />
          <button className="btn btn-ghost btn-sm btn-square lg:hidden" onClick={() => setOpen(false)} aria-label="Close menu">
            <FaXmark />
          </button>
        </div>
        <nav className="flex-1 space-y-1 overflow-y-auto p-3">
          {menu.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${isActive(item.href) ? "bg-primary text-primary-content" : "hover:bg-base-200"}`}
            >
              <item.icon /> {item.label}
            </Link>
          ))}
        </nav>
        <div className="border-t border-base-300 p-3">
          <button onClick={signOut} className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-error transition hover:bg-error/10">
            <FaRightFromBracket /> Sign Out
          </button>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 flex h-16 items-center justify-between border-b border-base-300 bg-base-100 px-4 md:px-6">
          <button className="btn btn-ghost btn-square lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu">
            <FaBars size={20} />
          </button>
          <p className="hidden font-semibold capitalize lg:block">{user.role} Dashboard</p>
          <div className="flex items-center gap-3">
            <Link href="/" className="btn btn-ghost btn-sm">
              <FaHouse /> <span className="hidden sm:inline">Home</span>
            </Link>
            <div className="flex items-center gap-3">
              {user.image ? (
                <img src={user.image} alt={user.name} className="h-10 w-10 rounded-full object-cover" />
              ) : (
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-content">
                  {user.name?.[0]?.toUpperCase()}
                </span>
              )}
              <div className="hidden text-right leading-tight sm:block">
                <p className="text-sm font-semibold">{user.name}</p>
                <span className={`badge badge-sm capitalize ${roleBadge[user.role] || "badge-info"}`}>{user.role}</span>
              </div>
            </div>
          </div>
        </header>
        <main className="p-4 md:p-6">{children}</main>
      </div>
    </div>
  );
}
