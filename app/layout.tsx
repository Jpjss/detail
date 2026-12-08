import type { Metadata, Viewport } from 'next'
import { Barlow_Condensed, Inter } from 'next/font/google'
import './globals.css'

const barlow = Barlow_Condensed({ subsets: ['latin'], weight: ['500', '600', '700', '800', '900'], variable: '--font-display' })
const inter = Inter({ subsets: ['latin'], variable: '--font-body' })
const title = 'JF Moto Detail | Estética Premium de Motos em Goiânia'
const description = 'Estética especializada em motocicletas em Goiânia. Lavagem técnica, revitalização e restauração estética com serviços a partir de R$ 50. Agende pelo WhatsApp.'
export const metadata: Metadata = { ...(process.env.VERCEL_PROJECT_PRODUCTION_URL ? { metadataBase: new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) } : {}), title, description, openGraph: { title, description, type: 'website', locale: 'pt_BR', images: ['/images/hero-motorcycle.png'] }, twitter: { card: 'summary_large_image', title, description, images: ['/images/hero-motorcycle.png'] }, icons: { icon: '/icon.svg' } }
export const viewport: Viewport = { themeColor: '#080808', colorScheme: 'dark' }
export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="pt-BR" className="bg-background"><body className={`${barlow.variable} ${inter.variable} font-sans`}>{children}</body></html>
}
