import { FaWhatsapp, FaInstagram, FaHammer } from 'react-icons/fa6'
import Foto from '../components/Foto.jsx'
import FormWhatsApp from '../components/FormWhatsapp.jsx'
import Revelar from '../components/Revelar.jsx'
import { contato, fotos, linkInstagram, linkWhatsApp } from '../content.js'

const redes = [
  { nome: 'WhatsApp', usuario: contato.whatsappExibicao, Icone: FaWhatsapp, link: linkWhatsApp('Olá! Vim pelo site da Don Jorge.') },
  { nome: 'Instagram da Don Jorge', usuario: `@${contato.instagram}`, Icone: FaInstagram, link: linkInstagram() },
  { nome: 'Instagram do maker', usuario: `@${contato.maker}`, Icone: FaHammer, link: linkInstagram(contato.maker) },
]

export default function Contato() {
  return (
    <>
      <Revelar as="section" className="faixa duas-colunas contato">
        <div>
          <h1>Gostou das nossas peças?</h1>
          <p>
            Entre em contato para fazer seu pedido, tirar dúvidas ou escolher um presente para quem ama um churrasco.
            Estamos em {contato.cidade} e enviamos para todo o Brasil.
          </p>
          <ul className="redes">
            {redes.map(({ nome, usuario, Icone, link }) => (
              <li key={nome}>
                <a href={link} target="_blank" rel="noreferrer">
                  <span className="redes-icone"><Icone aria-hidden="true" /></span>
                  <span>
                    <strong>{nome}</strong>
                    <small>{usuario}</small>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Foto src={fotos.marceloContato} alt="Marcelo Cancian forjando uma peça na bigorna" legenda="Marcelo" className="retrato" />
      </Revelar>

      {/* Para tirar o formulário, apague este bloco */}
      <div className="banda">
        <Revelar as="section" className="faixa contato-form">
          <h2>Prefere já mandar o pedido escrito?</h2>
          <p>Preencha abaixo e a mensagem abre pronta no seu WhatsApp.</p>
          <FormWhatsApp />
        </Revelar>
      </div>
    </>
  )
}