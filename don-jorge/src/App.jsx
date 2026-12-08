import { useEffect } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import Header from './components/Header.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Historia from './pages/Historia.jsx'
import Produtos from './pages/Produtos.jsx'
import Contato from './pages/Contato.jsx'

export default function App() {
  const { pathname, key } = useLocation()

  // Ao trocar de rota: vai para o produto pedido ou volta ao topo
  useEffect(() => {
    const alvo = pathname.startsWith('/produtos/') && document.getElementById(pathname.split('/')[2])
    if (alvo) alvo.scrollIntoView()
    else window.scrollTo(0, 0)
  }, [pathname, key]) // key: clicar de novo no mesmo produto também rola até ele

  return (
    <>
      <Header />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/historia" element={<Historia />} />
          <Route path="/produtos/:id?" element={<Produtos />} />
          <Route path="/contato" element={<Contato />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}