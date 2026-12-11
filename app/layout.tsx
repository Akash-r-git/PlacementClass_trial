import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Student Enrollment Portal",
  description: "A simple portal for students to enroll and see who's joined.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
