import { Link } from 'react-router-dom'
import Revelar from '../components/Revelar.jsx'
import { produtos, material, linkWhatsApp } from '../content.js'

const maior = Math.max(...produtos.map((p) => p.medida))

export default function Produtos() {
  return (
    <>
      <div className="produtos-topo">
        <Revelar as="section" className="faixa">
          <h1>Produtos</h1>
          <p className="intro">
            Quatro peças forjadas a quente em {material.toLowerCase()}. Por serem artesanais, as medidas são
            aproximadas e nenhuma sai exatamente igual à outra.
          </p>

          <h2 className="subtitulo">Compare os tamanhos</h2>
          <ul className="regua">
            {produtos.map((p, i) => (
              <li key={p.id}>
                <Link to={`/produtos/${p.id}`}>
                  <span className="regua-nome">{p.nome}</span>
                  <span className="barra-trilho">
                    <span className="barra-aco" style={{ width: `${(p.medida / maior) * 100}%`, '--atraso': `${i * 0.12}s` }} />
                  </span>
                  <span className="regua-medida">{p.medida} cm</span>
                  <img className="regua-miniatura" src={p.imagem} alt="" />
                </Link>
              </li>
            ))}
          </ul>
        </Revelar>
      </div>

      {produtos.map((p, i) => (
        // o id fica fora do Revelar para o link da régua parar na posição certa
        <article key={p.id} id={p.id} className={`produto-bloco ${i % 2 ? '' : 'banda'}`}>
          <Revelar className={`faixa produto ${i % 2 ? 'inverter' : ''}`}>
            <figure className="moldura">
              <div className="moldura-foto">
                <img src={p.imagem} alt={p.nome} loading={i ? 'lazy' : undefined} />
              </div>
              {/* linha de cota, como em um desenho técnico */}
              <figcaption className="cota">{p.medida} cm</figcaption>
            </figure>
            <div className="produto-info">
              <h2>{p.nome}</h2>
              <span className="torcido" aria-hidden="true" />
              <p>{p.descricao}</p>
              <dl>
                <div>
                  <dt>Medida aproximada</dt>
                  <dd>{p.medida} cm</dd>
                </div>
                <div>
                  <dt>Material</dt>
                  <dd>{material}</dd>
                </div>
                <div>
                  <dt>Fabricação</dt>
                  <dd>Forjado à mão</dd>
                </div>
              </dl>
              <a className="botao" href={linkWhatsApp(`Olá! Tenho interesse no ${p.nome.toLowerCase()} (${p.medida} cm).`)} target="_blank" rel="noreferrer">
                Pedir pelo WhatsApp
              </a>
            </div>
          </Revelar>
        </article>
      ))}

      <Revelar as="section" className="faixa legado">
        <p>Prefere ver tudo em um arquivo?</p>
        <a href="catalogo-don-jorge.pdf" download className="botao vazado">Baixar catálogo (PDF)</a>
      </Revelar>
    </>
  )
}