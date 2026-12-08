import { useState } from 'react'
import { produtos, linkWhatsApp } from '../content.js'

// Sem backend e sem integração: monta o texto e abre o WhatsApp do visitante
export default function FormWhatsApp() {
  const [form, setForm] = useState({ nome: '', interesse: 'Kit parrillero', mensagem: '' })
  const mudar = (e) => setForm({ ...form, [e.target.name]: e.target.value })

  function enviar(e) {
    e.preventDefault()
    const texto = [`Olá! Meu nome é ${form.nome}.`, `Tenho interesse em: ${form.interesse}.`, form.mensagem]
      .filter(Boolean)
      .join('\n')
    window.open(linkWhatsApp(texto), '_blank', 'noopener')
  }

  return (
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
  )
}