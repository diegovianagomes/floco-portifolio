"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useEffect, useState } from "react"
import { INSTAGRAM } from "@/lib/site"

export type ItemMenu = { slug: string; nome: string; total: number }

export default function Menu({ itens }: { itens: ItemMenu[] }) {
  const caminho = usePathname()
  const [aberto, setAberto] = useState(false)

  // biome-ignore lint/correctness/useExhaustiveDependencies: fecha o menu quando a página muda
  useEffect(() => setAberto(false), [caminho])

  const ativo = (href: string) => caminho === href || caminho.startsWith(`${href}/`)
  const classe = (href: string) =>
    `block py-2 lg:py-1 hover:text-azul ${ativo(href) ? "text-azul" : "text-tinta"}`

  return (
    <header className="sticky top-0 z-20 border-b border-fio bg-white lg:h-screen lg:w-60 lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r">
      <div className="flex items-center justify-between px-5 py-3 lg:px-6 lg:pb-6 lg:pt-8">
        <Link href="/" aria-label="Floc.o Arquitetura, página inicial">
          <img src="/marca.svg" alt="" width={344} height={264} className="h-14 w-auto lg:h-20" />
        </Link>
        <button
          type="button"
          className="py-2 text-base font-medium lg:hidden"
          aria-expanded={aberto}
          aria-controls="menu"
          onClick={() => setAberto(!aberto)}
        >
          {aberto ? "Fechar" : "Menu"}
        </button>
      </div>

      <nav
        id="menu"
        className={`${aberto ? "block" : "hidden"} max-h-[calc(100dvh-5.5rem)] overflow-y-auto px-5 pb-6 text-lg font-medium lg:block lg:max-h-none lg:px-6 lg:text-[15px]`}
      >
        <ul className="border-t border-fio py-4 lg:py-6">
          {itens.map((i) => (
            <li key={i.slug}>
              <Link href={`/${i.slug}`} className={classe(`/${i.slug}`)}>
                {i.nome}
                <sup className="ml-0.5 text-[0.65em] font-normal text-cinza">{i.total}</sup>
              </Link>
            </li>
          ))}
        </ul>
        <ul className="border-t border-fio pt-4 font-normal lg:pt-6">
          <li>
            <Link href="/quem-sou" className={classe("/quem-sou")}>
              Quem somos
            </Link>
          </li>
          <li>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="block py-2 hover:text-azul lg:py-1">
              Instagram
            </a>
          </li>
        </ul>
      </nav>
    </header>
  )
}
