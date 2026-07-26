import { ReactNode } from "react"
import Script from "next/script"
import { ThemeProvider } from "next-themes"

export default function WorkspaceLayout({ children }: { children: ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" disableTransitionOnChange>
      {/* Puter.js — provides free GPT-4o and Claude access in the browser */}
      <Script src="https://js.puter.com/v2/" strategy="beforeInteractive" />
      <div className="h-screen w-screen overflow-hidden bg-bg-base text-text-primary">
        {children}
      </div>
    </ThemeProvider>
  )
}
