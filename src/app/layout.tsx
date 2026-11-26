import "@/styles/globals.css"
import localFont from "next/font/local"
import { cn } from "@/lib/utils"

const satoshi = localFont({
  src: "../../public/fonts/Satoshi-Variable.woff2",
  variable: "--font-sans",
  weight: "300 900",
  display: "swap",
})

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={cn(satoshi.variable)}>
      <body>{children}</body>
    </html>
  )
}