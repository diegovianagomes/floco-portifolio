import Link from "next/link"

export default function NotFound() {
  return (
    <div className="secao par min-h-[50vh] pt-8">
      <h1 className="titulo">Página não encontrada</h1>
      <p>
        Este endereço não existe no site.{" "}
        <Link href="/" className="font-medium text-azul underline">
          Ver os projetos
        </Link>
      </p>
    </div>
  )
}
