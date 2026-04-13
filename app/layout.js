import "@/app/_styles/globals.css";
import { Josefin_Sans } from "next/font/google";

import Logo from "@/app/_components/Logo";
import Navigation from "@/app/_components/Navigation";
import Header from "./_components/Header";
import { ReservationsProvider } from "./_components/ReservationsContext";

const josefin_sans = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: {
    template: "%s | The Wild Oasis",
    default: "Welcome / The Wild Oasis",
  },
  description:
    "Luxurious and sustainable hotel in the heart of nature. Experience tranquility and eco-friendly comfort at The Wild Oasis.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`min-h-screen bg-primary-950 text-primary-100 ${josefin_sans.className} flex flex-col relative`}
      >
        <Header />
        <div className="flex-1 px-8 py-12 grid ">
          <ReservationsProvider>
            <main className="max-w-7xl mx-auto w-full">{children}</main>
          </ReservationsProvider>
        </div>
      </body>
    </html>
  );
}
