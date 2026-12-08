import { Link } from 'react-router-dom'
import Foto from '../components/Foto.jsx'
import Revelar from '../components/Revelar.jsx'
import { fotos } from '../content.js'

export default function Historia() {
  return (
    <>
      <Revelar as="section" className="faixa duas-colunas">
        <div>
          <h1>O nome é do pai</h1>
          <p>
            Don Jorge é uma homenagem ao grande exemplo da vida do Marcelo Cancian: o pai dele, Seu Jorge. Ou melhor,
            Don Jorge, seu eterno ídolo.
          </p>
          <p>
            Ao lado da companheira, Neide, mãe do Marcelo, Jorge forjou uma história de vida sólida como o aço. Foi com
            os dois que o filho aprendeu que o trabalho e a honestidade sempre recompensam.
          </p>
          <p>
            Marcar cada peça com o nome dele é a forma de demonstrar essa admiração e fazer com que seja lembrado como
            o grande homem que foi.
          </p>
        </div>
        <figure className="foto-historia">
          <Foto src={fotos.jorge} alt="Seu Jorge e Dona Neide abraçados no pátio de casa" legenda="o Jorge" className="retrato" />
          <figcaption>Seu Jorge e Dona Neide</figcaption>
        </figure>
      </Revelar>

      <div className="banda">
        <Revelar as="section" className="faixa duas-colunas inverter">
          <figure className="foto-historia">
            <Foto src={fotos.marceloForjando} alt="Marcelo Cancian martelando o aço em brasa na bigorna" legenda="Marcelo trabalhando na forja" className="retrato" />
            <figcaption>Marcelo na forja</figcaption>
          </figure>
          <div>
            <h2>O legado na bigorna</h2>
            <p>
              Em Júlio de Castilhos, no Rio Grande do Sul, Marcelo aquece o aço e dá forma a cada peça no martelo. Por
              isso nenhuma sai igual à outra.
            </p>
            <figure className="depoimento">
              <blockquote>
                <p>
                  Essa marca tem um valor enorme pra mim, pois ela é o símbolo de um legado deixado pelo meu saudoso
                  pai, o homem que, ao lado de minha mãe, me ensinou que o trabalho e a honestidade sempre vão me
                  recompensar.
                </p>
                <p>
                  E tenho orgulho de mostrar essa marca com as mãos sujas de um trabalho digno, e mostrar que estou
                  levando a sério todos os ensinamentos que ele me deixou.
                </p>
              </blockquote>
              <figcaption>Marcelo Cancian</figcaption>
            </figure>
          </div>
        </Revelar>
      </div>

      <Revelar as="section" className="faixa texto legado">
        <h2>Seja autêntico, seja de verdade</h2>
        <p>
          Quem faz com amor encontra pelo caminho gente que trabalha do mesmo jeito. É isso que faz crescer e gostar
          cada dia mais do próprio ofício.
        </p>
        <p>
          Aqui tudo é feito com verdade. A Don Jorge cresce graças a pessoas que, como nós, valorizam o que é autêntico
          e procuram um produto exclusivo, porque querem ser tratadas com exclusividade.
        </p>
        <Link to="/produtos" className="botao">Vem pra Don Jorge</Link>
      </Revelar>
    </>
  )
}