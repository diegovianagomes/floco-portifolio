import type { Metadata } from "next"

export const metadata: Metadata = {
  title: "Quem somos",
  description: "O estúdio, a equipe e as premiações da Floc.o Arquitetura.",
}

const premios = [
  ["3º lugar em competição fechada, Ottawa Housing Competition", "2019"],
  ["Seleção do 1º Guia IAB Agenda 2030, Colabore", "2020"],
  ["Seleção do 1º Guia IAB Agenda 2030, ModHaus", "2020"],
]

export default function QuemSomos() {
  return (
    <div className="secao pt-8">
      <div className="par">
        <h1 className="titulo">Quem somos</h1>
        <div className="max-w-[62ch] space-y-4 leading-relaxed">
          <p>
            Somos um estúdio que transcende a mera execução de projetos, onde a arquitetura e o design de interiores se
            convergem em uma prática que questiona, desconstrói e reconfigura as noções de espaço, função e
            sustentabilidade. Nosso compromisso não se restringe ao fortalecimento do sistema construtivo, mas se
            estende à construção de uma cultura própria, uma cultura construtiva que promove a descentralização das
            unidades produtivas e a criação de redes colaborativas, onde cada parceria emerge como um ato de resistência
            e reinvenção frente ao status quo.
          </p>
          <p>
            Ao conceber nossas soluções modulares e pré-fabricadas, concebidas a seco e elaboradas com materiais
            sustentáveis e renováveis, procuramos diminuir o impacto ambiental historicamente associado ao sistema
            tradicional de construção. Essa abordagem, ao mesmo tempo técnica e poética, interroga a própria lógica do
            desenvolvimento urbano, propondo uma estética que se alia à ética e à eficiência.
          </p>
          <p>
            Para nós, a demanda final do cliente não se resume à aquisição de uma solução estética ou meramente
            funcional, mas sim a uma experiência completa, um espaço que reflete a complexidade das relações humanas e
            ambientais. Nossos projetos são concebidos como textos abertos, onde cada módulo e cada conexão contam uma
            narrativa de transformação, instigando uma reflexão contínua sobre o que significa construir, em todos os
            sentidos. Em última análise, nosso trabalho é uma interrogação permanente sobre as possibilidades de um
            futuro em que o construído dialoga harmoniosamente com o natural e com a própria essência da experiência
            humana.
          </p>
        </div>
      </div>

      <section className="par mt-16 border-t border-fio pt-6 lg:mt-24">
        <h2 className="titulo">Equipe</h2>
        <div className="space-y-8">
          <div>
            <h3 className="text-lg font-medium">Diego Viana</h3>
            <p className="text-sm text-cinza">CAU A612030</p>
            <ul className="pt-2 leading-relaxed">
              <li>Arquiteto e Urbanista (Universidade Salvador, 2009)</li>
              <li>Analista de Sistemas (Unilavras, 2024)</li>
              <li>Especialista em Análise e Ciência de Dados (UNESC, 2024)</li>
              <li>Mestrando em Ciência da Computação (UFLA, 2025)</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-medium">Paula Louzada</h3>
            <p className="pt-2 leading-relaxed">Designer de Interiores (Universidade Salvador, 2016)</p>
          </div>
        </div>
      </section>

      <section className="par mt-16 border-t border-fio pt-6 lg:mt-24">
        <h2 className="titulo">Premiações</h2>
        <ul>
          {premios.map(([nome, ano]) => (
            <li key={nome} className="flex justify-between gap-6 border-b border-fio py-3 first:pt-0">
              <span>{nome}</span>
              <span className="text-cinza">{ano}</span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
