import type { Metadata } from "next";
import "./globals.css";
import ReduxProvider from "@/components/providers/ReduxProvider";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export const metadata: Metadata = {
  title: "DonareX - Support Our Elders",
  description:
    "DonareX is a charitable platform helping elderly people through compassionate donations and community support.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script src="https://checkout.razorpay.com/v1/checkout.js" async />
      </head>
      <body>
        <ReduxProvider>
          {children}
          <ToastContainer position="top-right" autoClose={5000} />
        </ReduxProvider>
      </body>
    </html>
  );
}
