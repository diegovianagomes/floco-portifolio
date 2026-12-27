import data from "@/data/projects.json"

export type Foto = { src: string; w: number; h: number; legenda?: string }
export type Bloco = { tipo: "titulo" | "texto"; texto: string }
export type Projeto = {
  slug: string
  categoria: string
  titulo: string
  ano: string
  local: string
  area: string
  status: string
  programa: string
  premio: string
  equipe: string
  fotografia: string
  nota: string
  texto: Bloco[]
  capa: Foto
  fotos: Foto[]
}

export const categorias = [
  { slug: "residencial", nome: "Residencial" },
  { slug: "institucional", nome: "Institucional" },
  { slug: "interiores", nome: "Interiores" },
  { slug: "incorporacao", nome: "Incorporação" },
  { slug: "urbanismo", nome: "Urbanismo" },
]

// A ordem do arquivo vale no site: do mais recente ao mais antigo.
export const projetos = data as Projeto[]

export const daCategoria = (slug: string) => projetos.filter((p) => p.categoria === slug)

export const url = (p: Projeto) => `/${p.categoria}/${p.slug}`
