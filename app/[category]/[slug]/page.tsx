import type { Metadata } from "next"
import Link from "next/link"
import { notFound } from "next/navigation"
import Foto from "@/components/foto"
import { daCategoria, projetos, url } from "@/lib/projects"

type Props = { params: Promise<{ category: string; slug: string }> }

export const dynamicParams = false
export const generateStaticParams = () => projetos.map((p) => ({ category: p.categoria, slug: p.slug }))

const buscar = async (params: Props["params"]) => {
  const { category, slug } = await params
  return projetos.find((p) => p.categoria === category && p.slug === slug)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await buscar(params)
  if (!p) return {}
  const texto = p.texto.find((b) => b.tipo === "texto")?.texto
  const resumo = texto
    ? texto.length > 155 ? `${texto.slice(0, 152).replace(/\s+\S*$/, "")}...` : texto
    : [p.titulo, p.programa, p.local, p.ano].filter(Boolean).join(", ")
  return {
    title: p.titulo,
    description: resumo,
    openGraph: { title: p.titulo, description: resumo, images: [`${p.capa.src}-1600.webp`] },
  }
}

export default async function PaginaProjeto({ params }: Props) {
  const p = await buscar(params)
  if (!p) notFound()

  const irmaos = daCategoria(p.categoria)
  const proximo = irmaos[(irmaos.indexOf(p) + 1) % irmaos.length]
  const ficha = [
    ["Local", p.local],
    ["Ano", p.ano],
    ["Área", p.area],
    ["Programa", p.programa],
    ["Status", p.status],
    ["Premiações", p.premio],
    ["Equipe", p.equipe],
    ["Fotografia e imagens", p.fotografia],
  ].filter(([, valor]) => valor)

  return (
    <article>
      <Foto
        foto={p.capa}
        alt={p.titulo}
        sizes="(min-width: 1024px) 85vw, 100vw"
        prioridade
        className="h-[52vh] w-full object-cover lg:h-[70vh]"
      />

      <div className="secao par pt-6 lg:pt-8">
        <h1 className="titulo">{p.titulo}</h1>
        <div>
          <dl className="text-[15px]">
            {ficha.map(([nome, valor]) => (
              <div key={nome} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-fio py-2.5 first:pt-0">
                <dt className="text-cinza">{nome}</dt>
                <dd className="whitespace-pre-line">{valor}</dd>
              </div>
            ))}
          </dl>
          {p.nota && <p className="pt-3 text-sm text-cinza">{p.nota}</p>}
          {p.texto.length > 0 && (
            <div className="max-w-[62ch] space-y-4 pt-10 leading-relaxed">
              {p.texto.map((b) =>
                b.tipo === "titulo" ? (
                  <h2 key={b.texto} className="pt-4 text-lg font-medium">{b.texto}</h2>
                ) : (
                  <p key={b.texto}>{b.texto}</p>
                ),
              )}
            </div>
          )}
        </div>
      </div>

      {p.fotos.length > 0 && (
        <div className="secao mt-16 gap-6 sm:columns-2 lg:mt-24">
          {p.fotos.map((f, i) => (
            <figure key={f.src} className="mb-6 break-inside-avoid">
              <Foto
                foto={f}
                alt={f.legenda || `${p.titulo}, imagem ${i + 2}`}
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
                className="h-auto w-full bg-nevoa"
              />
              {f.legenda && <figcaption className="pt-2 text-sm text-cinza">{f.legenda}</figcaption>}
            </figure>
          ))}
        </div>
      )}

      {proximo !== p && (
        <div className="secao mt-16 lg:mt-24">
          <Link href={url(proximo)} className="group block border-t border-fio pt-6">
            <span className="text-cinza">Próximo projeto</span>
            <span className="titulo mt-1 block group-hover:text-azul">{proximo.titulo}</span>
          </Link>
        </div>
      )}
    </article>
  )
}
