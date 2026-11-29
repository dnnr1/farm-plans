import type { ReactNode } from 'react'
import { Footer } from './Footer'
import { Header } from './Header'

export function PageLayout({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-[#FAF9F5] text-[#18201C]">
      <Header />
      <main className="flex-1">{children}</main>
      <Footer />
    </div>
  )
}
