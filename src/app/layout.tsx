import './globals.css'
import '../styles/react-select.css'
import '../styles/mobile-keyboard.css'
// imports inutilisés supprimés

// Teinte la barre du navigateur mobile (Safari/Chrome Android) même hors
// installation PWA — même bleu marine que l'écran de chargement et les icônes.
export const viewport = {
  themeColor: '#05122B',
}

import RootClientProviders from '@/components/providers/RootClientProviders'
import { bindRequestLocale, getRequestLocale } from '@/lib/i18n/server'
import ServiceWorkerRegistration from '@/components/ServiceWorkerRegistration'
import PWAInstall from '@/components/PWAInstall'
import CustomIcons from '@/components/CustomIcons'
import DynamicManifest from '@/components/DynamicManifest'
import { translateText } from '@/lib/i18n/translate'

export async function generateMetadata() {
  const locale = await getRequestLocale()
  return {
    title: 'OpenBTP',
    description: translateText(locale, 'Application de gestion de chantiers'),
    manifest: '/manifest.json',
    appleWebApp: {
      capable: true,
      statusBarStyle: 'black-translucent',
      title: 'OpenBTP',
    },
    icons: {
      icon: [
        { url: '/favicon.svg', type: 'image/svg+xml' },
        { url: '/favicon-16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-32.png', sizes: '32x32', type: 'image/png' },
      ],
      shortcut: '/favicon.svg',
      apple: [
        { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
        { url: '/favicon-192.png', sizes: '192x192', type: 'image/png' },
      ],
    },
  }
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const locale = await bindRequestLocale()
  return (
    <html lang={locale} suppressHydrationWarning>
      <body suppressHydrationWarning>
        <CustomIcons />
        <DynamicManifest />
        <RootClientProviders initialLocale={locale}>
          {children}
          <ServiceWorkerRegistration />
          <PWAInstall />
        </RootClientProviders>
      </body>
    </html>
  )
}
