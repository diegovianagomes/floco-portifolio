import type { MetadataRoute } from "next"
import { categorias, projetos, url } from "@/lib/projects"
import { SITE } from "@/lib/site"

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/quem-sou", ...categorias.map((c) => `/${c.slug}`), ...projetos.map(url)].map((caminho) => ({
    url: SITE + caminho,
  }))
}
