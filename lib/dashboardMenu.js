import { FaGaugeHigh, FaClipboardList, FaCreditCard, FaUserPen, FaPlus, FaWrench, FaInbox, FaUsers, FaListCheck, FaMoneyBillTransfer } from "react-icons/fa6";

const profile = { href: "/dashboard/profile", label: "Update Profile", icon: FaUserPen };

export const dashboardMenus = {
  customer: [
    { href: "/dashboard/customer", label: "Overview", icon: FaGaugeHigh },
    { href: "/dashboard/customer/bookings", label: "My Bookings", icon: FaClipboardList },
    { href: "/dashboard/customer/payments", label: "Payment History", icon: FaCreditCard },
    profile,
  ],
  technician: [
    { href: "/dashboard/technician", label: "Overview", icon: FaGaugeHigh },
    { href: "/dashboard/technician/add-service", label: "Add Service", icon: FaPlus },
    { href: "/dashboard/technician/my-services", label: "My Services", icon: FaWrench },
    { href: "/dashboard/technician/requests", label: "Requests", icon: FaInbox },
    profile,
  ],
  admin: [
    { href: "/dashboard/admin", label: "Overview", icon: FaGaugeHigh },
    { href: "/dashboard/admin/users", label: "Manage Users", icon: FaUsers },
    { href: "/dashboard/admin/services", label: "Service Approval", icon: FaListCheck },
    { href: "/dashboard/admin/bookings", label: "All Bookings", icon: FaClipboardList },
    { href: "/dashboard/admin/transactions", label: "Transactions", icon: FaMoneyBillTransfer },
    profile,
  ],
};
