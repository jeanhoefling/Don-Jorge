import { useState } from 'react'
import { Link, NavLink } from 'react-router-dom'

const links = [
  ['/', 'Início'],
  ['/produtos', 'Produtos'],
  ['/historia', 'Nossa história'],
  ['/contato', 'Contato'],
]

export default function Header() {
  const [aberto, setAberto] = useState(false)

  return (
    <header className="topo">
      <Link to="/" className="marca" onClick={() => setAberto(false)}>
        <img src="images/escudo.png" alt="Don Jorge, página inicial" />
      </Link>
      <button className="menu-botao" aria-expanded={aberto} aria-controls="menu" onClick={() => setAberto(!aberto)}>
        {aberto ? 'Fechar' : 'Menu'}
      </button>
      <nav id="menu" className={aberto ? 'aberto' : ''}>
        {links.map(([para, texto]) => (
          <NavLink key={para} to={para} end={para === '/'} onClick={() => setAberto(false)}>
            {texto}
          </NavLink>
        ))}
      </nav>
    </header>
  )
}
