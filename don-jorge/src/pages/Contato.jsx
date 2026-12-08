import { useState } from 'react'
import { contato, produtos, linkInstagram, linkWhatsApp } from '../content.js'

export default function Contato() {
  const [form, setForm] = useState({ nome: '', interesse: 'Kit parrillero', mensagem: '' })
  const mudar = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  // Sem backend: o formulário só monta a mensagem e abre o WhatsApp
  function enviar(e) {
    e.preventDefault()
    const texto = [`Olá! Meu nome é ${form.nome}.`, `Tenho interesse em: ${form.interesse}.`, form.mensagem]
      .filter(Boolean)
      .join('\n')
    window.open(linkWhatsApp(texto), '_blank', 'noopener')
  }

  return (
    <section className="faixa duas-colunas topo-alinhado">
      <div>
        <h1>Fale com a Don Jorge</h1>
        <p>Estamos em {contato.cidade} e enviamos para todo o Brasil.</p>
        <dl>
          <dt>WhatsApp</dt>
          <dd><a href={linkWhatsApp('Olá! Vim pelo site da Don Jorge.')} target="_blank" rel="noreferrer">{contato.whatsappExibicao}</a></dd>
          <dt>Instagram</dt>
          <dd><a href={linkInstagram()} target="_blank" rel="noreferrer">@{contato.instagram}</a></dd>
          <dt>Maker</dt>
          <dd><a href={linkInstagram(contato.maker)} target="_blank" rel="noreferrer">@{contato.maker}</a></dd>
        </dl>
      </div>

      <form onSubmit={enviar}>
        <label>
          Seu nome
          <input name="nome" value={form.nome} onChange={mudar} required autoComplete="name" />
        </label>
        <label>
          O que te interessa
          <select name="interesse" value={form.interesse} onChange={mudar}>
            <option>Kit parrillero</option>
            {produtos.map((p) => <option key={p.id}>{p.nome}</option>)}
            <option>Outro assunto</option>
          </select>
        </label>
        <label>
          Mensagem (opcional)
          <textarea name="mensagem" rows="4" value={form.mensagem} onChange={mudar} />
        </label>
        <button type="submit" className="botao">Enviar pelo WhatsApp</button>
      </form>
    </section>
  )
}
