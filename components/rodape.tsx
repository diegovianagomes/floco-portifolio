import Link from "next/link"
import { INSTAGRAM } from "@/lib/site"

export default function Rodape() {
  return (
    <footer className="mt-24 px-5 pb-8 lg:mt-32 lg:px-8">
      <div className="flex flex-wrap items-end gap-x-12 gap-y-6 pb-8">
        <img src="/marca.svg" alt="" width={344} height={264} className="h-32 w-auto lg:h-44" />
        <ul className="flex flex-wrap gap-x-8 gap-y-2 text-sm font-medium">
          <li>
            <Link href="/quem-sou" className="hover:text-azul">Quem somos</Link>
          </li>
          <li>
            <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" className="hover:text-azul">Instagram</a>
          </li>
          <li>
            <a href="#topo" className="hover:text-azul">Voltar ao topo</a>
          </li>
        </ul>
      </div>
      <p className="border-t border-fio pt-5 text-sm text-cinza">Floc.o Arquitetura</p>
    </footer>
  )
}
