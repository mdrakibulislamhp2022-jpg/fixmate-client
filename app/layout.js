import "./globals.css";
import { Toaster } from "sonner";
export const metadata = {
  title: "FixMate | Device & Home Appliance Repair",
  description: "Book verified technicians for phone, laptop, AC, fridge, TV and more. Pay only after the job is done.",
};
export default function RootLayout({ children }) {
  return (
    <html lang="en" data-theme="fixmate">
      <body className="min-h-screen bg-base-100">
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
