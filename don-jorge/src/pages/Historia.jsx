import Foto from '../components/Foto.jsx'
import { fotos } from '../content.js'

export default function Historia() {
  return (
    <>
      <section className="faixa duas-colunas">
        <div>
          <h1>O nome é do pai</h1>
          <p>
            Don Jorge é uma homenagem a Jorge, pai do Marcelo Cancian, o maker que forja cada peça em Júlio de
            Castilhos, no Rio Grande do Sul.
          </p>
          <p className="pendente">Espaço para texto: quem foi o Jorge, o que ele fazia e lembranças que marcaram.</p>
        </div>
        <Foto src={fotos.jorge} alt="Jorge, pai do Marcelo" legenda="o Jorge" className="retrato" />
      </section>

      <section className="faixa duas-colunas inverter">
        <Foto src={fotos.marceloForjando} alt="Marcelo Cancian forjando uma peça" legenda="Marcelo trabalhando na forja" className="retrato" />
        <figure>
          <blockquote>
            <p>
              Essa marca tem um valor enorme pra mim, pois ela é o símbolo de um legado deixado pelo meu saudoso pai,
              o homem que, ao lado de minha mãe, me ensinou que o trabalho e a honestidade sempre vão me recompensar.
            </p>
            <p>
              E tenho orgulho de mostrar essa marca com as mãos sujas de um trabalho digno, e mostrar que estou levando
              a sério todos os ensinamentos que ele me deixou.
            </p>
          </blockquote>
          <figcaption>Marcelo Cancian</figcaption>
        </figure>
      </section>

      <section className="faixa texto">
        <h2>Seja autêntico, seja de verdade</h2>
        <p>
          Faça tudo com amor pelo que faz. Assim você vai encontrar pelo caminho pessoas que fazem da mesma forma, e
          isso vai te fazer crescer e amar cada dia mais o seu trabalho.
        </p>
        <p>
          Aqui tudo o que a gente faz é com verdade. A Don Jorge já é sucesso graças a pessoas que, como nós, entendem
          o que é ser autêntico e procuram produtos exclusivos, porque é com exclusividade que querem ser tratadas.
        </p>
      </section>
    </>
  )
}
