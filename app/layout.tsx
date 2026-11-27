import type { Metadata, Viewport } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import { META_PIXEL_ID } from "@/lib/pixel";

const montserrat = Montserrat({
  subsets: ["latin"],
  variable: "--font-montserrat",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Veja o que está acontecendo com o seu desejo",
  description:
    "Um quiz da SER Sexualidades & Relacionamentos para descobrir os principais fatores que podem estar atrapalhando o seu desejo hoje. Leva poucos minutos e não é um diagnóstico.",
  openGraph: {
    title: "Veja o que está acontecendo com o seu desejo",
    description:
      "Poucos minutos e no final você vê os fatores que mais aparecem nas suas respostas. Feito por psicólogas.",
    locale: "pt_BR",
    type: "website",
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fcf8f8" },
    { media: "(prefers-color-scheme: dark)", color: "#16171a" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    // a variavel da fonte fica no <html>: globals.css monta --texto e --display
    // em :root, e um var() so enxerga o que foi definido no proprio escopo ou acima
    <html lang="pt-BR" className={montserrat.variable}>
      <head>
        {/* Meta Pixel: inline no <head> pra fbq existir antes de qualquer evento do funil */}
        <script
          dangerouslySetInnerHTML={{
            __html: `!function(f,b,e,v,n,t,s){if(f.fbq)return;n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments)};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';n.queue=[];t=b.createElement(e);t.async=!0;t.src=v;s=b.getElementsByTagName(e)[0];s.parentNode.insertBefore(t,s)}(window,document,'script','https://connect.facebook.net/en_US/fbevents.js');fbq('init','${META_PIXEL_ID}');fbq('track','PageView');`,
          }}
        />
        <noscript>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            height="1"
            width="1"
            style={{ display: "none" }}
            alt=""
            src={`https://www.facebook.com/tr?id=${META_PIXEL_ID}&ev=PageView&noscript=1`}
          />
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
