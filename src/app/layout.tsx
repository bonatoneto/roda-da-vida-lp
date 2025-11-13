import type { Metadata } from 'next';
import { Raleway, Playfair_Display } from 'next/font/google';
import './globals.css';

const playfairDisplay = Playfair_Display({
  variable: '--font-playfairDisplay',
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

const raleway = Raleway({
  variable: '--font-raleway',
  subsets: ['latin'],
  weight: ['100', '200', '300', '400', '500', '600', '700', '800', '900'],
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://rodadavida.camilacapel.com'),
  title: 'Roda da Vida: Equilibre as 8 Áreas da Sua Vida em Minutos',
  description:
    'A Roda da Vida é um teste visual gratuito que avalia 8 áreas essenciais da sua existência. Descubra em minutos o que está em equilíbrio, o que precisa de atenção e crie um plano de ação para transformar sua vida.',
  alternates: {
    canonical: '/',
  },
  keywords: [
    'Roda da Vida',
    'Teste de Roda da Vida',
    'Avaliação Pessoal',
    'Equilíbrio de Vida',
    'Desenvolvimento Pessoal',
    'Autoavaliação',
    'Plano de Ação Pessoal',
    'Bem-estar',
    'Crescimento Pessoal',
    'Vida Equilibrada',
  ],
  openGraph: {
    title: 'Roda da Vida | Descubra o Equilíbrio da Sua Vida Agora',
    description:
      'Avalie instantaneamente 8 áreas essenciais com o teste gratuito Roda da Vida e tenha clareza sobre suas prioridades.',
    url: '/',
    siteName: 'Roda da Vida',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Roda da Vida | Descubra o Equilíbrio da Sua Vida Agora',
      },
    ],
    locale: 'pt_BR',
    type: 'website',
  },
  icons: {
    icon: [
      {
        url: '/favicon.ico',
        sizes: '32x32',
      },
      {
        url: '/favicon.svg',
        type: 'image/svg+xml',
      },
      {
        url: '/favicon-16x16.png',
        type: 'image/png',
        sizes: '96x96',
      },
      {
        url: '/favicon-32x32.png',
        type: 'image/png',
        sizes: '32x32',
      },
      {
        url: '/favicon-16x16.png',
        type: 'image/png',
        sizes: '16x16',
      },
    ],
    apple: [
      {
        url: '/apple-touch-icon.png',
        sizes: '180x180',
        type: 'image/png',
      },
    ],
  },
  manifest: '/site.webmanifest',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html className='bg-off-white-pure' lang='pt-BR'>
      <body
        className={`${playfairDisplay.variable} ${raleway.variable} scroll-smooth antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
