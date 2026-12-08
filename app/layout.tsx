import type { Metadata } from "next"
import "./globals.css"

export const metadata: Metadata = {
  title: "TOTOMAS DS - Plataforma de Dropshipping",
  description: "Herramientas profesionales para análisis de productos, precios e imágenes",
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  )
}
