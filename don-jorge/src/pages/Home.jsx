import { Link } from 'react-router-dom'
import Revelar from '../components/Revelar.jsx'
import { produtos, kit } from '../content.js'

export default function Home() {
  return (
    <>
      <section className="capa">
        <img className="capa-img" src="images/capa-brasa.webp" alt="Escudo Don Jorge sobre carnes assando na brasa" />
        <div className="capa-texto">
          <h1 className="forjado">Feito no fogo <br />para usar no fogo</h1>
          <p>Artigos para churrasco forjados à mão em Júlio de Castilhos, RS. Cada peça é única.</p>
          <div className="acoes">
            <Link to="/produtos" className="botao">Ver produtos</Link>
            <a href="catalogo-don-jorge.pdf" download className="botao vazado">Baixar catálogo (PDF)</a>
          </div>
        </div>
      </section>

      <Revelar as="section" className="faixa duas-colunas">
        <img className="foto" src="images/na-parrilla.webp" alt="Ferramentas Don Jorge apoiadas na grelha com carne sobre o fogo" />
        <div>
          <h2>Somos amantes do churrasco</h2>
          <p>
            O preparo do assado é mais do que colocar um pedaço de carne no fogo: é o momento de reunir a família,
            os amigos e celebrar a vida. Por isso forjamos peças únicas e funcionais para facilitar a vida do assador.
          </p>
          <p>
            No forjamento a quente, o aço é aquecido até poder ser trabalhado. Uma simples barra se transforma em um
            objeto com personalidade e utilidade, que também decora a sua área de churrasco.
          </p>
        </div>
      </Revelar>

      <Revelar as="section" className="banda">
        <div className="faixa">
        <h2>A linha completa</h2>
        <ul className="vitrine">
          {produtos.map((p) => (
            <li key={p.id}>
              <Link to={`/produtos/${p.id}`}>
                <span className="vitrine-foto">
                  <img src={p.imagem} alt="" loading="lazy" />
                  <span className="vitrine-acao">Ver detalhes</span>
                </span>
                <strong>{p.nome}</strong>
                <span className="vitrine-medida">{p.medida} cm</span>
              </Link>
            </li>
          ))}
        </ul>
        </div>
      </Revelar>

      <Revelar as="section" className="faixa duas-colunas inverter">
        <img className="foto" src="images/pecas-e-caixas.webp" alt="Peças Don Jorge sobre a mesa, com caixas de madeira ao fundo" loading="lazy" />
        <div>
          <h2>Kit parrillero</h2>
          <p>
            Artigos de churrasco feitos para facilitar a vida de quem se dedica a fazer o assado e ama fazer churrasco.
            São peças artesanais, forjadas à mão, com funcionalidade e originalidade.
          </p>
          <h3>O que vem no kit</h3>
          <ul className="kit-itens">
            {kit.map((item) => <li key={item}>{item}</li>)}
          </ul>
          <Link to="/contato" className="botao">Consultar o kit</Link>
        </div>
      </Revelar>

      <Revelar as="section" className="banda">
        <div className="faixa legado">
        <blockquote>Don Jorge, mais que uma marca, um legado de trabalho.</blockquote>
        <Link to="/historia">Conheça a história por trás do nome</Link>
        </div>
      </Revelar>
    </>
  )
}