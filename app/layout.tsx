import "./globals.css";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
export const metadata = { title: "Pizza Yollo" };
export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="fr"><body><Header />{children}<Footer /></body></html>;
}
