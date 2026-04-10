import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import { Analytics } from '@vercel/analytics/next'
import './globals.css'

const _geist = Geist({ subsets: ["latin"] });
const _geistMono = Geist_Mono({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: 'DriveUp - Escuela de Manejo en Buenos Aires',
  description: 'Clases de manejo puerta a puerta con instructores profesionales. Autos manuales y automáticos. Servicio en CABA y PBA con disponibilidad inmediata.',
  generator: 'v0.app',
  icons: {
    icon: [
      {
        url: '/logonuevo.png',
      },
    ],
    apple: '/logonuevo.png',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es">
      <body className="font-sans antialiased">
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}
