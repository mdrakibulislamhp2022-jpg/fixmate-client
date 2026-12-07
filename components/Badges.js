const statusStyles = {
  requested: "bg-blue-100 text-blue-700",
  accepted: "bg-indigo-100 text-indigo-700",
  "in-progress": "bg-amber-100 text-amber-700",
  completed: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-700",
  cancelled: "bg-gray-200 text-gray-700",
};

const statusLabels = {
  requested: "Requested",
  accepted: "Accepted",
  "in-progress": "In Progress",
  completed: "Completed",
  rejected: "Rejected",
  cancelled: "Cancelled",
};

const base = "inline-flex items-center whitespace-nowrap rounded-full px-3 py-1 text-xs font-semibold";

export function StatusBadge({ status }) {
  return <span className={`${base} ${statusStyles[status] || "bg-gray-100 text-gray-700"}`}>{statusLabels[status] || status}</span>;
}

export function PaymentBadge({ status }) {
  const paid = status === "paid";
  return <span className={`${base} ${paid ? "bg-green-100 text-green-700" : "bg-orange-100 text-orange-700"}`}>{paid ? "Paid" : "Unpaid"}</span>;
}
