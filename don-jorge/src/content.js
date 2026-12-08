// Textos, produtos e contatos do site ficam todos aqui.

export const contato = {
  whatsapp: '5555996609989', // 55 (Brasil) + 55 (DDD) + número
  whatsappExibicao: '(55) 99660-9989',
  instagram: 'donjorgeart.churrasco',
  maker: 'marcelocancian',
  cidade: 'Júlio de Castilhos, RS',
}

export const linkWhatsApp = (mensagem) =>
  `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(mensagem)}`

export const linkInstagram = (usuario = contato.instagram) =>
  `https://www.instagram.com/${usuario}/`

// Coloque o arquivo em public/images e informe o caminho, ex.: 'images/jorge.jpg'
export const fotos = {
  jorge: 'images/jorge.webp',
  marceloForjando: 'images/marcelo-forjando.webp',
  marceloContato: 'images/contato-imagem.png', 
}

export const produtos = [
  {
    id: 'garfo-pequeno',
    nome: 'Garfo pequeno',
    medida: 30,
    imagem: 'images/garfo-pequeno.webp',
    descricao:
      'Para o preparo de carnes em grelhas ou parrillas e também na hora do corte para servir, com mais segurança no manuseio.',
  },
  {
    id: 'garfo-grande',
    nome: 'Garfo grande',
    medida: 40,
    imagem: 'images/garfo-grande.webp',
    descricao:
      'O mesmo garfo em versão mais longa: do preparo na grelha ou parrilla ao corte para servir, com a mão mais longe do calor.',
  },
  {
    id: 'virador',
    nome: 'Virador de carnes',
    medida: 60,
    imagem: 'images/virador.webp',
    descricao:
      'Facilita o manuseio de pedaços grandes ou pequenos e mantém o calor do fogo longe das mãos do assador. Tem encaixe para o dedo indicador.',
  },
  {
    id: 'aticador',
    nome: 'Atiçador de brasas',
    medida: 70,
    imagem: 'images/aticador.webp',
    descricao:
      'Para manejar o braseiro em churrasqueiras e parrillas. O desenho alongado e o encaixe para o indicador dão um manuseio seguro e confortável.',
  },
]

export const material = 'Aço 1020'

// PROVISÓRIO: confirmar a composição real do kit antes de publicar
export const kit = [
  'Garfo pequeno (30 cm)',
  'Garfo grande (40 cm)',
  'Virador de carnes (60 cm)',
  'Atiçador de brasas (70 cm)',
  'Caixa de madeira para guardar ou presentear',
]