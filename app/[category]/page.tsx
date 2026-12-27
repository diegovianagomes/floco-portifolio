import type { Metadata } from "next"
import { notFound } from "next/navigation"
import Grade from "@/components/grade"
import { categorias, daCategoria } from "@/lib/projects"

type Props = { params: Promise<{ category: string }> }

export const dynamicParams = false
export const generateStaticParams = () => categorias.map((c) => ({ category: c.slug }))

const buscar = async (params: Props["params"]) => {
  const { category } = await params
  return categorias.find((c) => c.slug === category)
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const c = await buscar(params)
  return c ? { title: c.nome, description: `Projetos da Floc.o em ${c.nome.toLowerCase()}.` } : {}
}

export default async function Categoria({ params }: Props) {
  const c = await buscar(params)
  if (!c) notFound()

  return (
    <div className="secao pt-8">
      <h1 className="titulo pb-10">{c.nome}</h1>
      <Grade projetos={daCategoria(c.slug)} />
    </div>
  )
}
