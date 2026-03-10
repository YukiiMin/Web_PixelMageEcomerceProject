import { Footer } from '@/components/layout/footer'
import { Header } from '@/components/layout/header'
import { StarBackground } from '@/components/ui/star-background'

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className="flex min-h-screen flex-col relative w-full overflow-x-hidden">
      <StarBackground count={80} />
      <Header />
      <main className="flex-1 w-full pt-16">{children}</main>
      <Footer />
    </div>
  )
}
