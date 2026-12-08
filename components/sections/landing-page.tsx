'use client'

import Image from 'next/image'
import { useRef, useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowRight, Check, ChevronDown, Droplets, MapPin, Menu, MessageCircle, ShieldCheck, Sparkles, Wrench, X, Zap, Crosshair, Heart, Handshake } from 'lucide-react'
import { site, stages, whatsappLink } from '@/config/site'

const generalLink = whatsappLink(site.messages.general)
const nav = [{ label: 'Início', href: '#inicio' }, { label: 'Serviços', href: '#servicos' }, { label: 'Diferenciais', href: '#diferenciais' }, { label: 'Antes e depois', href: '#transformacao' }, { label: 'Sobre nós', href: '#sobre' }, { label: 'Contato', href: '#contato' }]

function Brand() {
  return <a className="brand" href="#inicio" aria-label="JF Moto Detail — início"><Image className="brand-logo" src="/images/jf-logo-transparent.png" alt="" width={160} height={80} /></a>
}
function Action({ children, href = generalLink, secondary = false, className = '' }: { children: React.ReactNode; href?: string; secondary?: boolean; className?: string }) {
  const external = href.startsWith('https://')
  return <a className={`action ${secondary ? 'action-outline' : 'action-red'} ${className}`} href={href} {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}>{children}<ArrowRight size={18} aria-hidden="true" /></a>
}
function Reveal({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  const reduced = useReducedMotion()
  return <motion.div className={className} initial={reduced ? false : { opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: .1 }} transition={{ duration: .55 }}>{children}</motion.div>
}
function Header() {
  const [open, setOpen] = useState(false)
  return <header className="header"><div className="header-inner"><Brand /><nav className="desktop-nav" aria-label="Navegação principal">{nav.map(item => <a key={item.href} href={item.href}>{item.label}</a>)}</nav><Action className="header-cta">Agendar agora</Action><button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Fechar menu' : 'Abrir menu'} aria-expanded={open} aria-controls="mobile-menu">{open ? <X /> : <Menu />}</button></div><motion.nav id="mobile-menu" className="mobile-nav" aria-label="Navegação móvel" initial={false} animate={open ? { height: 'auto', opacity: 1 } : { height: 0, opacity: 0 }} style={{ overflow: 'hidden', visibility: open ? 'visible' : 'hidden' }}>{nav.map(item => <a key={item.href} href={item.href} onClick={() => setOpen(false)}>{item.label}</a>)}<Action>Agendar agora</Action></motion.nav></header>
}
function Hero() {
  return <section id="inicio" className="hero"><Image className="hero-bg" src={site.images.hero} alt="" fill priority sizes="100vw" /><div className="hero-shade" /><div className="hero-layout container"><div className="hero-copy"><div className="eyebrow"><span /> ESTÉTICA PREMIUM DE MOTOS</div><h1>SUA MOTO MERECE<br />MAIS QUE UMA<br /><em>SIMPLES LAVAGEM.</em></h1><p>Transformamos cada detalhe da sua motocicleta com técnicas profissionais de limpeza, revitalização e proteção. Conheça um novo nível de cuidado para sua máquina.</p><div className="hero-actions"><Action><MessageCircle size={19} /> Agendar pelo WhatsApp</Action><Action href="#servicos" secondary>Conhecer os serviços</Action></div><div className="hero-caption"><span className="caption-line" /> SUA PAIXÃO. NOSSA PERFEIÇÃO.</div></div><div className="hero-mascot"><Image src={site.images.mascot} alt="Mascote oficial da JF Moto Detail com os braços cruzados" fill priority sizes="(max-width: 768px) 55vw, 30vw" /></div><span className="hero-side">CUIDADO EM CADA DETALHE &nbsp; / &nbsp; GOIÂNIA – GO</span></div><div className="hero-bottom container"><a href="#servicos" className="scroll-link"><ArrowDown size={16} /> ROLE PARA EXPLORAR</a><span className="hero-count"><b>01</b> / 06</span></div></section>
}
function TrustBar() {
  return <div className="trust-bar"><div className="container trust-inner"><div><ShieldCheck /><span>ATENDIMENTO <b>ESPECIALIZADO</b></span></div><div><Droplets /><span>PRODUTOS <b>PROFISSIONAIS</b></span></div><div><Crosshair /><span>CUIDADO EM <b>CADA DETALHE</b></span></div><div><MapPin /><span>GOIÂNIA <b>– GO</b></span></div></div></div>
}
function SectionHeading({ kicker, title, description }: { kicker: string; title: React.ReactNode; description?: string }) {
  return <div className="section-heading"><div><div className="eyebrow"><span /> {kicker}</div><h2>{title}</h2></div>{description && <p>{description}</p>}</div>
}
function Services() {
  return <section className="section services" id="servicos"><div className="container"><Reveal><SectionHeading kicker="ESCOLHA SEU STAGE" title={<>TRÊS NÍVEIS DE CUIDADO.<br /><em>UMA ÚNICA PAIXÃO.</em></>} description="Escolha o tratamento ideal para sua motocicleta e deixe cada detalhe com a gente." /></Reveal><div className="stages">{stages.map((stage, index) => <Reveal key={stage.number} className={`stage ${index === 1 ? 'featured' : ''}`}><div className="stage-image"><Image src={stage.image} alt="" fill sizes="(max-width: 800px) 100vw, 33vw" /><div className="stage-label">STAGE <b>{stage.number}</b></div></div><div className="stage-body"><div className="stage-title-row"><div><span className="overline">STAGE {stage.number}</span><h3>{stage.title}</h3></div><span className="stage-index">/{stage.number}</span></div><p>{stage.description}</p><div className="stage-price"><span>A PARTIR DE</span><strong><small>R$</small> {stage.price}<small>,00</small></strong></div><div className="stage-divider" /><ul>{stage.items.map(item => <li key={item}><Check size={15} />{item}</li>)}</ul><Action href={whatsappLink(stage.message)} secondary={index !== 1}>Agendar stage {index + 1}</Action></div></Reveal>)}</div><p className="pricing-note">* Valores iniciais para motos de baixa cilindrada. Motos com excesso de barro pesado ou graxa incrustada podem ter acréscimo de R$ 20 a R$ 30, mediante avaliação prévia.</p></div></section>
}
function Comparison() {
  const [value, setValue] = useState(50)
  return <section className="section comparison-section" id="transformacao"><div className="container"><Reveal><SectionHeading kicker="CUIDADO QUE SE VÊ" title={<>O RESULTADO<br /><em>FALA POR SI.</em></>} description="Cada detalhe faz a diferença. Veja o potencial da sua moto." /></Reveal><div className="compare-layout"><div className="compare-image"><Image src={site.images.after} alt="" fill sizes="(max-width: 800px) 100vw, 65vw" /><div className="compare-before" style={{ clipPath: `inset(0 ${100 - value}% 0 0)` }}><Image src={site.images.before} alt="" fill sizes="(max-width: 800px) 100vw, 65vw" /></div><span className="compare-tag before-tag">ANTES</span><span className="compare-tag after-tag">DEPOIS</span><div className="compare-divider" style={{ left: `${value}%` }}><span>↔</span></div><input type="range" min="0" max="100" value={value} onChange={e => setValue(Number(e.target.value))} aria-label="Ajustar comparação de antes e depois" /></div><div className="compare-copy"><span className="big-slash">{'//'}</span><h3>DETALHES QUE<br />FAZEM A<br /><em>DIFERENÇA.</em></h3><p>Da limpeza à proteção, cada etapa é pensada para valorizar o que faz a sua moto ser única.</p><div className="small-rule" /><Action secondary>Fale com a gente</Action></div></div></div></section>
}
const benefits = [
  { icon: Droplets, title: 'Lavagem técnica', text: 'Cuidado especializado em cada etapa.' },
  { icon: Sparkles, title: 'Limpeza profunda', text: 'Atenção onde a lavagem comum não chega.' },
  { icon: ShieldCheck, title: 'Proteção e conservação', text: 'Produtos profissionais para cuidar da sua máquina.' },
  { icon: Crosshair, title: 'Cada detalhe importa', text: 'Precisão para valorizar sua motocicleta.' },
  { icon: Handshake, title: 'Atendimento personalizado', text: 'Cada moto tem sua história e suas necessidades.' },
  { icon: Heart, title: 'Paixão por duas rodas', text: 'O mesmo cuidado de quem também ama motos.' },
]
function Benefits() {
  return <section className="section benefits" id="diferenciais"><div className="container"><Reveal><SectionHeading kicker="POR QUE JF MOTO DETAIL" title={<>NÃO É APENAS LAVAGEM.<br /><em>É DETAILING.</em></>} description="Técnica, dedicação e paixão por motos em cada serviço." /></Reveal><div className="benefits-grid">{benefits.map(({ icon: Icon, title, text }) => <Reveal className="benefit" key={title}><Icon size={25} /><h3>{title}</h3><p>{text}</p></Reveal>)}</div></div></section>
}
const steps = [{ title: 'Agendamento', text: 'Entre em contato pelo WhatsApp e escolha o tratamento desejado.', icon: MessageCircle }, { title: 'Avaliação', text: 'A motocicleta é avaliada para identificar suas necessidades e confirmar o valor.', icon: Crosshair }, { title: 'Detalhamento', text: 'Realizamos os procedimentos com atenção, técnica e produtos adequados.', icon: Wrench }, { title: 'Entrega', text: 'Receba sua motocicleta limpa, revitalizada e com acabamento profissional.', icon: Zap }]
function Process() {
  return <section className="section process"><div className="container"><Reveal><SectionHeading kicker="SIMPLES ASSIM" title={<>SUA MOTO EM OUTRO NÍVEL<br /><em>EM QUATRO PASSOS.</em></>} /></Reveal><div className="steps">{steps.map(({ title, text, icon: Icon }, index) => <Reveal className="step" key={title}><div className="step-top"><span>0{index + 1}</span><Icon size={22} /></div><h3>{title}</h3><p>{text}</p></Reveal>)}</div></div></section>
}
function About() {
  return <section className="section about" id="sobre"><div className="container about-grid"><div className="about-image"><Image src={site.images.hero} alt="Motocicleta esportiva em uma garagem" fill sizes="(max-width: 800px) 100vw, 50vw" /><div className="about-stamp">JF <small>MOTO DETAIL<br />GOIÂNIA – GO</small></div></div><Reveal className="about-copy"><div className="eyebrow"><span /> QUEM SOMOS</div><h2>MOVIDOS PELA PAIXÃO<br /><em>POR DUAS RODAS.</em></h2><p>A JF Moto Detail nasceu da paixão por motocicletas e pelo cuidado em cada detalhe. Nosso propósito é oferecer uma experiência que vai além de uma lavagem convencional, proporcionando limpeza técnica, revitalização estética e conservação da sua máquina.</p><p>Acreditamos que cada motocicleta possui sua própria história e merece um tratamento especial. Por isso, trabalhamos com atenção, dedicação e respeito em cada etapa do serviço.</p><strong>SUA PAIXÃO, NOSSA PERFEIÇÃO.</strong><Action href="#contato" secondary>Conheça a JF</Action></Reveal></div></section>
}
const gallery = [{ title: 'Lavagem técnica', image: site.images.detailing }, { title: 'Snow Foam', image: site.images.detailing }, { title: 'Revitalização de motor', image: site.images.after }, { title: 'Detalhamento de rodas', image: site.images.finish }, { title: 'Restauração estética', image: site.images.hero }, { title: 'Acabamento premium', image: site.images.finish }]
function Gallery() {
  const [selected, setSelected] = useState(0)
  const dialog = useRef<HTMLDialogElement>(null)
  return <section className="section gallery-section"><div className="container"><Reveal><SectionHeading kicker="NOSSA INSPIRAÇÃO" title={<>CUIDADO EM CADA<br /><em>ÂNGULO.</em></>} description="Uma prévia do universo do detailing." /></Reveal><div className="gallery-grid">{gallery.map((item, index) => <button key={item.title} className="gallery-item" onClick={() => { setSelected(index); dialog.current?.showModal() }} aria-label={`Ampliar imagem: ${item.title}`}><Image src={item.image} alt="" fill sizes="(max-width: 800px) 50vw, 33vw" /><span>{item.title} <ArrowRight size={16} /></span></button>)}</div><dialog className="lightbox" ref={dialog} onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}><div className="lightbox-content"><button className="lightbox-close" onClick={() => dialog.current?.close()} aria-label="Fechar imagem"><X /></button><Image src={gallery[selected].image} alt={gallery[selected].title} width={1200} height={800} /><p>{gallery[selected].title}</p></div></dialog></div></section>
}
const faqs = [
  ['Qual a diferença entre os três Stages?', 'O Stage 1 é voltado à manutenção; o Stage 2 aprofunda a limpeza e revitalização; e o Stage 3 inclui restauração estética e acabamento premium.'],
  ['O valor é o mesmo para todas as motocicletas?', 'Os valores informados são iniciais para motos de baixa cilindrada. O valor é confirmado após avaliação.'],
  ['Existe acréscimo para motos muito sujas?', 'Motos com excesso de barro pesado ou graxa incrustada podem ter acréscimo de R$ 20 a R$ 30, mediante avaliação prévia.'],
  ['Como faço para agendar?', 'É só entrar em contato pelo WhatsApp e informar o tratamento desejado.'],
  ['Quanto tempo demora o serviço?', 'A duração depende da avaliação e do tratamento escolhido. Consulte pelo WhatsApp.'],
  ['Onde fica a JF Moto Detail?', 'Estamos em Goiânia – GO. Consulte o endereço completo pelo WhatsApp.'],
]
function FAQ() {
  return <section className="section faq"><div className="container faq-grid"><div><div className="eyebrow"><span /> TIRE SUAS DÚVIDAS</div><h2>PERGUNTAS<br /><em>FREQUENTES.</em></h2><p>Precisa de mais alguma informação? Estamos prontos para ajudar.</p><Action>Falar pelo WhatsApp</Action></div><div>{faqs.map(([question, answer]) => <details key={question}><summary>{question}<ChevronDown size={20} /></summary><p>{answer}</p></details>)}</div></div></section>
}
function FinalCTA() {
  return <section className="final-cta" id="contato"><div className="container final-inner"><div className="final-copy"><div className="eyebrow"><span /> SUA MOTO MERECE O MELHOR</div><h2>PRONTO PARA<br /><em>TRANSFORMAR</em><br />SUA MOTO?</h2><p>Agende seu atendimento e descubra um novo nível de cuidado para sua motocicleta.</p><Action><MessageCircle size={19} /> Quero agendar agora</Action><div className="contact-line"><MapPin size={16} /> {site.location} <span /> <a href={generalLink} target="_blank" rel="noopener noreferrer"><MessageCircle size={16} /> {site.phone}</a></div></div><div className="final-mascot"><Image src={site.images.mascotPointing} alt="Mascote oficial da JF Moto Detail apontando" fill sizes="(max-width: 800px) 70vw, 40vw" /></div></div></section>
}
function Footer() {
  return <footer><div className="container"><div className="footer-main"><div><Brand /><p>Estética premium para quem vive<br />a paixão por duas rodas.</p></div><div><h3>EXPLORE</h3><a href="#servicos">Serviços</a><a href="#diferenciais">Diferenciais</a><a href="#sobre">Sobre nós</a></div><div><h3>FALE COM A GENTE</h3><a href={generalLink} target="_blank" rel="noopener noreferrer">WhatsApp: {site.phone}</a><span>{site.location}</span>{site.instagram && <a href={site.instagram} target="_blank" rel="noopener noreferrer">Instagram</a>}</div><div className="footer-mantra">SUA PAIXÃO.<br /><em>NOSSA PERFEIÇÃO.</em></div></div><div className="footer-bottom"><span>© {new Date().getFullYear()} JF MOTO DETAIL. TODOS OS DIREITOS RESERVADOS.</span><span>FEITO PARA QUEM AMA MOTOS.</span></div></div></footer>
}
export function LandingPage() {
  return <><Header /><main><Hero /><TrustBar /><Services /><Comparison /><Benefits /><Process /><About /><Gallery /><FAQ /><FinalCTA /></main><Footer /><a className="floating-whatsapp" href={generalLink} target="_blank" rel="noopener noreferrer" aria-label="Agendar pelo WhatsApp"><MessageCircle /></a><div className="mobile-book"><a href={generalLink} target="_blank" rel="noopener noreferrer"><MessageCircle size={19} /> AGENDAR PELO WHATSAPP <ArrowRight size={18} /></a></div></>
}
