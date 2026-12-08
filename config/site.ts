export const site = {
  name: 'JF Moto Detail',
  tagline: 'Estética Premium de Motos',
  location: 'Goiânia – GO',
  phone: '(62) 99101-7449',
  whatsapp: '5562991017449',
  instagram: '',
  address: '',
  hours: '',
  showTestimonials: false,
  images: {
    hero: '/images/hero-motorcycle.png',
    detailing: '/images/detailing.png',
    finish: '/images/finish.png',
    before: '/images/before.png',
    after: '/images/after.png',
    mascot: '/images/mascot-crossed.png',
    mascotPointing: '/images/mascot-pointing.png',
    mascotTowel: '/images/mascot-towel.png',
  },
  messages: {
    general: 'Olá! Conheci a JF Moto Detail pelo site e gostaria de agendar um atendimento para minha moto.',
    stage1: 'Olá! Gostaria de agendar o Stage 1 — Manutenção, a partir de R$ 50. Podemos verificar a disponibilidade?',
    stage2: 'Olá! Gostaria de agendar o Stage 2 — Revitalização, a partir de R$ 90. Podemos verificar a disponibilidade?',
    stage3: 'Olá! Gostaria de agendar o Stage 3 — Restauração & Brilho, a partir de R$ 170. Podemos verificar a disponibilidade?',
  },
}

export function whatsappLink(message: string) {
  return `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`
}

export const stages = [
  { number: '01', title: 'Manutenção', price: '50', description: 'O cuidado ideal para manter sua motocicleta limpa e bem conservada no dia a dia.', items: ['Lavagem técnica', 'Aplicação de Snow Foam', 'Espuma ativa', 'Limpeza detalhada com pincéis', 'Acabamento profissional'], image: site.images.detailing, message: site.messages.stage1 },
  { number: '02', title: 'Revitalização', price: '90', description: 'Uma limpeza mais profunda, focada na revitalização e conservação dos componentes.', items: ['Desengraxe da corrente', 'Limpeza profunda', 'Revitalização do motor', 'Aplicação de produtos com aerógrafo', 'Proteção e conservação'], image: site.images.after, message: site.messages.stage2 },
  { number: '03', title: 'Restauração & Brilho', price: '170', description: 'Uma experiência completa de detalhamento, restauração estética e acabamento premium.', items: ['Descontaminação de rodas e escapamento', 'Restauração de plásticos e metais', 'Revitalização estética', 'Brilho intenso', 'Acabamento de alto nível'], image: site.images.finish, message: site.messages.stage3 },
]
