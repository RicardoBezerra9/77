import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Baterias On",
  description: "Troca de bateria com instalação rápida. Baterias On.",
  openGraph: { title: "Baterias On", description: "Encontre a bateria ideal para seu veículo.", type: "website", images: ["/images/og-1200x630.png"] },
  twitter: { card: "summary_large_image", title: "Baterias On", images: ["/images/og-1200x630.png"] }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <body>
        <header className="sticky top-0 z-50 backdrop-blur bg-brand-950/70 border-b border-white/10">
          <div className="container py-3 flex items-center justify-between">
            <a href="/" className="text-xl font-semibold">Baterias <span className="text-brand-300">On</span></a>
            <nav className="text-sm text-brand-200 flex gap-6">
              <a href="/#como-funciona" className="hover:text-white">Como funciona</a>
              <a href="/#perguntas" className="hover:text-white">Perguntas</a>
              <a href="/sobre" className="hover:text-white">Sobre</a>
              <a href="/contato" className="hover:text-white">Contato</a>
            </nav>
          </div>
        </header>
        <main className="container py-10">{children}</main>
        <footer className="border-t border-white/10 py-10 text-sm text-brand-300">
          <div className="container flex flex-col md:flex-row gap-4 justify-between">
            <span>© {new Date().getFullYear()} Baterias On</span>
            <span>Entrega rápida com instalação. Cidades: capitais do Brasil + Campina Grande.</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
