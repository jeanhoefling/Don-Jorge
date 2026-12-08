import { contato, linkInstagram, linkWhatsApp } from '../content.js'

export default function Footer() {
  return (
    <footer className="rodape">
      <div>
        <p className="lema">Feito no fogo para usar no fogo</p>
        <p>{contato.cidade}. Enviamos para todo o Brasil.</p>
      </div>
      <div>
        <p><a href={linkWhatsApp('Olá! Vim pelo site da Don Jorge.')} target="_blank" rel="noreferrer">WhatsApp {contato.whatsappExibicao}</a></p>
        <p><a href={linkInstagram()} target="_blank" rel="noreferrer">@{contato.instagram}</a></p>
      </div>
      <div className="creditos">
        <p>Maker: <a href={linkInstagram(contato.maker)} target="_blank" rel="noreferrer">Marcelo Cancian</a></p>
        <p>Fotos de produto: André Maino</p>
      </div>
    </footer>
  )
}
