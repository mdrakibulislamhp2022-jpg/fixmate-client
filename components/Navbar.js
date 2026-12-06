"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { toast } from "sonner";
import { FaBars } from "react-icons/fa6";
import { authClient } from "@/lib/auth-client";
import { dashboardPath } from "@/lib/roles";
import Logo from "@/components/Logo";
const links = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/about", label: "How It Works" },
];
const roleBadge = { customer: "badge-info", technician: "badge-warning", admin: "badge-error" };
export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const user = session?.user;
  const isActive = (href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const closeMenu = () => document.activeElement?.blur();
  const signOut = async () => {
    closeMenu();
    await authClient.signOut();
    toast.success("Signed out successfully");
    router.push("/");
    router.refresh();
  };
  return (
    <header className="sticky top-0 z-50 border-b border-base-300 bg-base-100/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <div className="dropdown md:hidden">
            <button tabIndex={0} className="btn btn-ghost btn-square" aria-label="Open menu">
              <FaBars size={20} />
            </button>
            <ul tabIndex={0} className="menu dropdown-content z-10 mt-3 w-56 rounded-box border border-base-300 bg-base-100 p-2 shadow-lg">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} onClick={closeMenu} className={isActive(l.href) ? "font-semibold text-primary" : ""}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <Logo />
        </div>
        <nav className="hidden md:block">
          <ul className="flex items-center gap-1">
            {links.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className={`rounded-lg px-3 py-2 text-sm font-medium transition hover:bg-base-200 ${isActive(l.href) ? "bg-primary/10 text-primary" : ""}`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          {isPending ? (
            <div className="h-10 w-24 animate-pulse rounded-lg bg-base-200" />
          ) : user ? (
            <div className="dropdown dropdown-end">
              <button tabIndex={0} className="btn btn-ghost btn-circle avatar" aria-label="Account menu">
                {user.image ? (
                  <img src={user.image} alt={user.name} className="h-10 w-10 rounded-full object-cover" />
                ) : (
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-content">
                    {user.name?.[0]?.toUpperCase()}
                  </span>
                )}
              </button>
              <div tabIndex={0} className="dropdown-content z-10 mt-3 w-64 rounded-box border border-base-300 bg-base-100 p-4 shadow-lg">
                <p className="font-semibold">{user.name}</p>
                <p className="truncate text-xs opacity-70">{user.email}</p>
                <span className={`badge mt-2 capitalize ${roleBadge[user.role] || "badge-info"}`}>{user.role}</span>
                <ul className="menu mt-3 p-0">
                  <li><Link href={dashboardPath(user.role)} onClick={closeMenu}>Dashboard</Link></li>
                  <li><Link href="/dashboard/profile" onClick={closeMenu}>Update Profile</Link></li>
                  <li><button onClick={signOut}>Sign Out</button></li>
                </ul>
              </div>
            </div>
          ) : (
            <>
              <Link href="/sign-in" className="btn btn-ghost btn-sm">Sign In</Link>
              <Link href="/sign-up" className="btn btn-primary btn-sm">Sign Up</Link>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
