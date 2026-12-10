"use client";
import { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { authClient } from "@/lib/auth-client";
import { apiFetch } from "@/lib/apiClient";

const ROLES = ["customer", "technician", "admin"];
const roleStyles = {
  customer: "bg-blue-100 text-blue-700",
  technician: "bg-amber-100 text-amber-700",
  admin: "bg-red-100 text-red-700",
};

export default function ManageUsersPage() {
  const { data: session } = authClient.useSession();
  const [users, setUsers] = useState(null);
  const [error, setError] = useState("");
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const [target, setTarget] = useState(null);
  const [busy, setBusy] = useState(false);

  const load = useCallback(() => {
    apiFetch("/api/admin/users")
      .then(setUsers)
      .catch((err) => setError(err.message));
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const submit = async () => {
    setBusy(true);
    try {
      await apiFetch(`/api/admin/users/${target.user._id}/role`, {
        method: "PATCH",
        body: JSON.stringify({ role: target.role }),
      });
      toast.success(`${target.user.name} is now a ${target.role}`);
    } catch (err) {
      toast.error(err.message);
    } finally {
      setBusy(false);
      setTarget(null);
      load();
    }
  };

  if (error) {
    return <div className="rounded-2xl border border-error/30 bg-error/10 p-6 text-error">{error}</div>;
  }

  if (!users) {
    return <div className="h-72 animate-pulse rounded-2xl bg-base-100" />;
  }

  const q = search.trim().toLowerCase();
  const list = users.filter(
    (u) =>
      (roleFilter === "all" || u.role === roleFilter) &&
      (!q || (u.name || "").toLowerCase().includes(q) || (u.email || "").toLowerCase().includes(q))
  );

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-2xl font-bold">Manage Users</h1>
        <p className="text-sm opacity-70">See everyone on FixMate and change roles.</p>
      </div>

      <div className="flex flex-wrap gap-3">
        <input
          className="input input-bordered w-full sm:max-w-xs"
          placeholder="Search by name or email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <select className="select select-bordered" value={roleFilter} onChange={(e) => setRoleFilter(e.target.value)}>
          <option value="all">All roles</option>
          {ROLES.map((r) => (
            <option key={r} value={r}>{r}</option>
          ))}
        </select>
      </div>

      {list.length === 0 ? (
        <div className="rounded-2xl border border-base-300 bg-base-100 py-16 text-center">
          <p className="text-lg font-semibold">No users found</p>
          <p className="mt-1 text-sm opacity-70">Try a different search or role filter.</p>
        </div>
      ) : (
        <div className="overflow-x-auto rounded-2xl border border-base-300 bg-base-100 shadow-sm">
          <table className="table">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Role</th>
                <th>Change role</th>
              </tr>
            </thead>
            <tbody>
              {list.map((u) => {
                const self = u.email === session?.user?.email;
                return (
                  <tr key={u._id}>
                    <td>
                      <div className="flex items-center gap-3">
                        {u.image ? (
                          <img src={u.image} alt="" className="h-10 w-10 rounded-full object-cover" />
                        ) : (
                          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary font-semibold text-primary-content">
                            {u.name?.[0]?.toUpperCase()}
                          </span>
                        )}
                        <span className="font-medium">{u.name}{self ? " (you)" : ""}</span>
                      </div>
                    </td>
                    <td>{u.email}</td>
                    <td>
                      <span className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold capitalize ${roleStyles[u.role] || ""}`}>
                        {u.role}
                      </span>
                    </td>
                    <td>
                      <select
                        className="select select-bordered select-sm"
                        value={u.role}
                        disabled={self}
                        title={self ? "You cannot change your own role" : ""}
                        onChange={(e) => setTarget({ user: u, role: e.target.value })}
                      >
                        {ROLES.map((r) => (
                          <option key={r} value={r}>{r}</option>
                        ))}
                      </select>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {target && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="w-full max-w-md rounded-2xl bg-base-100 p-6 shadow-xl">
            <h3 className="text-lg font-bold">Change role?</h3>
            <p className="mt-2 text-sm opacity-80">
              <span className="font-semibold">{target.user.name}</span> will change from{" "}
              <span className="font-semibold">{target.user.role}</span> to{" "}
              <span className="font-semibold">{target.role}</span>.
            </p>
            <div className="mt-6 flex justify-end gap-2">
              <button className="btn btn-ghost" disabled={busy} onClick={() => setTarget(null)}>Back</button>
              <button className="btn btn-primary" disabled={busy} onClick={submit}>
                {busy ? <span className="loading loading-spinner loading-sm" /> : "Confirm"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
