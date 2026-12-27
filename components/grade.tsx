import Link from "next/link"
import Foto from "@/components/foto"
import { type Projeto, url } from "@/lib/projects"

export default function Grade({ projetos }: { projetos: Projeto[] }) {
  return (
    <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2">
      {projetos.map((p) => (
        <li key={p.slug}>
          <Link href={url(p)} className="group block">
            <div className="aspect-[8/5] overflow-hidden bg-nevoa">
              <Foto
                foto={p.capa}
                alt=""
                sizes="(min-width: 1024px) 40vw, (min-width: 640px) 50vw, 100vw"
                className="h-full w-full object-cover"
              />
            </div>
            <h3 className="mt-3 font-medium group-hover:text-azul">{p.titulo}</h3>
            <p className="text-sm text-cinza">{[p.local, p.ano].filter(Boolean).join(", ")}</p>
          </Link>
        </li>
      ))}
    </ul>
  )
}
