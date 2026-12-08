import { Link } from 'react-router-dom'
import { produtos, material, linkWhatsApp } from '../content.js'

const maior = Math.max(...produtos.map((p) => p.medida))

export default function Produtos() {
  return (
    <>
      <section className="faixa">
        <h1>Produtos</h1>
        <p className="intro">
          Quatro peças forjadas a quente em {material.toLowerCase()}. Por serem artesanais, as medidas são aproximadas e
          nenhuma sai exatamente igual à outra.
        </p>

        <h2 className="subtitulo">Compare os tamanhos</h2>
        <ul className="regua">
          {produtos.map((p) => (
            <li key={p.id}>
              <Link to={`/produtos/${p.id}`}>
                <span>{p.nome}</span>
                <span className="barra-trilho">
                  <span className="barra-aco" style={{ width: `${(p.medida / maior) * 100}%` }} />
                </span>
                <span>{p.medida} cm</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {produtos.map((p, i) => (
        <article key={p.id} id={p.id} className={`faixa produto ${i % 2 ? 'inverter' : ''}`}>
          <img src={p.imagem} alt={p.nome} loading={i ? 'lazy' : undefined} />
          <div>
            <h2>{p.nome}</h2>
            <p>{p.descricao}</p>
            <dl>
              <dt>Medida aproximada</dt>
              <dd>{p.medida} cm</dd>
              <dt>Material</dt>
              <dd>{material}</dd>
            </dl>
            <a className="botao" href={linkWhatsApp(`Olá! Tenho interesse no ${p.nome.toLowerCase()} (${p.medida} cm).`)} target="_blank" rel="noreferrer">
              Pedir pelo WhatsApp
            </a>
          </div>
        </article>
      ))}

      <section className="faixa legado">
        <p>Prefere ver tudo em um arquivo?</p>
        <a href="catalogo-don-jorge.pdf" download className="botao vazado">Baixar catálogo (PDF)</a>
      </section>
    </>
  )
}
