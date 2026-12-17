import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import PageTransition from "@/components/layout/PageTransition";
import ScrollProgress from "@/components/layout/ScrollProgress";

export const metadata: Metadata = {
  title: {
    default: "Fondation Francis Ngannou | Agir, accompagner, construire",
    template: "%s | Fondation Francis Ngannou",
  },
  description:
    "Découvrez la Fondation Francis Ngannou, ses engagements, ses initiatives et les possibilités de proposer un projet ou un partenariat.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fr">
      <body>
        <ScrollProgress />
        <Header />
        <PageTransition>{children}</PageTransition>
        <Footer />
      </body>
    </html>
  );
}
