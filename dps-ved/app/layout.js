import "./globals.css";
import { AuthProvider } from "@/lib/auth";
import { StudentProvider } from "@/lib/StudentContext";

export const metadata = {
  title: {
    template: '%s | DPS Ved',
    default: 'DPS Ved — School Management System',
  },
  description: "Complete school management system for Delhi Public School. Manage students, teachers, attendance, exams, fees, and more.",
  keywords: "school management, DPS, student management, attendance, exams, fees",
};

import { ToastProvider } from "@/components/Toast/ToastProvider";

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning data-scroll-behavior="smooth">
      <body>
        <ToastProvider>
          <AuthProvider>
            <StudentProvider>
              {children}
            </StudentProvider>
          </AuthProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
