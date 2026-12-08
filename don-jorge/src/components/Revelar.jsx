import { useEffect, useRef, useState } from 'react'

// Anima o conteúdo na primeira vez que ele entra na tela
export default function Revelar({ as: Tag = 'div', className = '', children }) {
  const ref = useRef(null)
  const [visivel, setVisivel] = useState(false)

  useEffect(() => {
    const observador = new IntersectionObserver(
      ([entrada]) => {
        if (entrada.isIntersecting) {
          setVisivel(true)
          observador.disconnect()
        }
      },
      // dispara quando o topo da seção passa um pouco da base da tela
      { rootMargin: '0px 0px -12% 0px' },
    )
    observador.observe(ref.current)
    return () => observador.disconnect()
  }, [])

  return (
    <Tag ref={ref} className={`${className} revelar ${visivel ? 'visivel' : ''}`}>
      {children}
    </Tag>
  )
}