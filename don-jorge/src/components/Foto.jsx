// Mostra a imagem ou, se ainda não houver, um espaço reservado
export default function Foto({ src, alt, legenda, className = '' }) {
  if (src) return <img className={`foto ${className}`} src={src} alt={alt} />
  return (
    <div className={`foto reservado ${className}`}>
      <span>Espaço para foto: {legenda}</span>
    </div>
  )
}
