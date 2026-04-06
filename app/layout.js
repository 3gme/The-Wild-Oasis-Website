import "@/app/_styles/globals.css";
import Logo from "@/app/_components/Logo";
import Navigation from "@/app/_components/Navigation";

export const metadata = {
  title: "The Wild Oasis",
  description:
    "Discover the beauty of nature at The Wild Oasis, your ultimate destination for cabin rentals and outdoor adventures.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-primary-950 text-primary-100">
        <header>
          <Logo />
          <Navigation />
        </header>
        <main>{children}</main>
        <footer>
          <p>&copy; 2023 The Wild Oasis. All rights reserved.</p>
        </footer>
      </body>
    </html>
  );
}
