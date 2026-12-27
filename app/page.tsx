import Link from "next/link"
import Foto from "@/components/foto"
import Grade from "@/components/grade"
import { categorias, daCategoria, projetos, url } from "@/lib/projects"

export default function Home() {
  const abertura = projetos.find((p) => p.slug === "casa-alem-mar") ?? projetos[0]

  return (
    <>
      <Link href={url(abertura)} className="block">
        <Foto
          foto={abertura.capa}
          alt={abertura.titulo}
          sizes="(min-width: 1024px) 85vw, 100vw"
          prioridade
          className="h-[58vh] w-full object-cover lg:h-[70vh]"
        />
      </Link>

      <section className="secao par pt-6 lg:pt-8">
        <h1 className="titulo">Floc.o Arquitetura</h1>
        <p className="max-w-[62ch] leading-relaxed">
          Somos um estúdio que transcende a mera execução de projetos, onde a arquitetura e o design de interiores se
          convergem em uma prática que questiona, desconstrói e reconfigura as noções de espaço, função e
          sustentabilidade.
        </p>
      </section>

      <section className="secao mt-16 lg:mt-24">
        <div className="par border-t border-fio pt-6">
          <h2 className="text-xl font-medium">Projetos</h2>
          <ul className="text-xl font-medium lg:text-2xl">
            {categorias.map((c) => (
              <li key={c.slug}>
                <a href={`#${c.slug}`} className="block py-1 hover:text-azul">
                  {c.nome} <span className="font-normal text-cinza">{daCategoria(c.slug).length}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {categorias.map((c) => {
        const lista = daCategoria(c.slug)
        return (
          <section key={c.slug} id={c.slug} className="secao mt-20 scroll-mt-20 lg:mt-28 lg:scroll-mt-0">
            <div className="flex flex-wrap items-baseline justify-between gap-4 border-t border-fio pb-8 pt-6">
              <h2 className="titulo">{c.nome}</h2>
              {lista.length > 4 && (
                <Link href={`/${c.slug}`} className="font-medium text-azul hover:underline">
                  Ver os {lista.length} projetos
                </Link>
              )}
            </div>
            <Grade projetos={lista.slice(0, 4)} />
          </section>
        )
      })}
    </>
  )
}
