import "@/styles/globals.css"
import { IBM_Plex_Sans } from "next/font/google"
import { cn } from "@/lib/utils"
import { Toaster } from "@/components/ui/sonner"
import SessionHelper from "@/components/global/SessionHelper"

const mainFont = IBM_Plex_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
})

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={cn(mainFont.className)}>
      <body>
        {children}
        <SessionHelper />
        <Toaster />
      </body>
    </html>
  )
}