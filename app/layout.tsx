import type { Metadata } from "next"
import { Rethink_Sans } from "next/font/google"
import type React from "react"
import Menu from "@/components/menu"
import Rodape from "@/components/rodape"
import { categorias, daCategoria } from "@/lib/projects"
import { SITE } from "@/lib/site"
import "./globals.css"

const fonte = Rethink_Sans({ subsets: ["latin"], display: "swap" })

export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: { default: "Floc.o Arquitetura", template: "%s | Floc.o Arquitetura" },
  description: "Projetos de arquitetura, interiores e urbanismo da Floc.o, de Diego Viana e Paula Louzada.",
  openGraph: { siteName: "Floc.o Arquitetura", locale: "pt_BR", type: "website", images: ["/compartilhar.jpg"] },
  twitter: { card: "summary_large_image" },
}

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const itens = categorias.map((c) => ({ ...c, total: daCategoria(c.slug).length }))
  return (
    <html lang="pt-BR">
      <body id="topo" className={`${fonte.className} bg-white text-tinta antialiased`}>
        <div className="lg:flex">
          <Menu itens={itens} />
          <div className="min-w-0 flex-1">
            <main>{children}</main>
            <Rodape />
          </div>
        </div>
      </body>
    </html>
  )
}
