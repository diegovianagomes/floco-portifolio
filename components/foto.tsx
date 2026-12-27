import type { Foto as TFoto } from "@/lib/projects"

// Cada foto existe em duas larguras (800 e 1600).
export default function Foto({
  foto,
  alt,
  sizes,
  className = "",
  prioridade = false,
}: {
  foto: TFoto
  alt: string
  sizes: string
  className?: string
  prioridade?: boolean
}) {
  return (
    <img
      src={`${foto.src}-1600.webp`}
      srcSet={`${foto.src}-800.webp 800w, ${foto.src}-1600.webp 1600w`}
      sizes={sizes}
      width={foto.w}
      height={foto.h}
      alt={alt}
      loading={prioridade ? "eager" : "lazy"}
      fetchPriority={prioridade ? "high" : "auto"}
      decoding="async"
      className={className}
    />
  )
}
