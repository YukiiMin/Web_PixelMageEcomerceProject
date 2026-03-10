import { Button } from '@/components/ui/button'
import { ArrowRight, Shield, Sparkle, Sparkles, Zap } from 'lucide-react'
import Link from 'next/link'

export default function LandingPage() {
  return (
    <div className="flex flex-col items-center w-full">
      {/* Hero Section */}
      <section className="relative w-full min-h-[90vh] flex flex-col items-center justify-center px-4 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/20 rounded-full blur-[120px] opacity-50 animate-pulse pointer-events-none" />
        <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] bg-secondary/20 rounded-full blur-[100px] opacity-40 pointer-events-none" />

        <div className="relative z-10 flex flex-col items-center text-center max-w-4xl mx-auto space-y-8 mt-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-primary/20 text-sm font-medium text-primary mb-4 animate-fade-in-up">
            <Sparkles className="h-4 w-4" />
            <span>Kỷ Nguyên Tarot 4.0 Đã Mở</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-serif font-bold tracking-tight text-white drop-shadow-2xl">
            Vận Mệnh Nằm Trong <br className="hidden md:block" />
            <span className="bg-gradient-gold bg-clip-text text-transparent">
              Lá Bài Của Bạn
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl leading-relaxed mx-auto">
            Trải nghiệm đọc bài Tarot chân thực với độ chính xác cao nhờ công
            nghệ AI. Sưu tầm thẻ bài thật qua NFC và đưa chúng vào ví kỹ thuật
            số của bạn.
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-4 pt-4">
            <Link href="/tarot">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-105 transition-all text-lg px-8 h-14 rounded-xl shadow-[0_0_20px_rgba(212,184,87,0.3)]"
              >
                Rút Bài Ngay
                <Sparkle className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Link href="/marketplace">
              <Button
                size="lg"
                variant="outline"
                className="glass border-primary/30 hover:bg-primary/10 text-lg px-8 h-14 rounded-xl"
              >
                Khám Phá Cửa Hàng
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="w-full max-w-7xl mx-auto px-4 py-24 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-white mb-4">
            Quyền Năng Của PixelMage
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Kết hợp giữa nghệ thuật bói toán cổ xưa và công nghệ hiện đại
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="p-8 rounded-2xl glass-card relative group overflow-hidden border border-border/50 hover:border-primary/50 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Zap className="h-24 w-24 text-primary" />
            </div>
            <div className="h-12 w-12 rounded-xl bg-primary/20 flex items-center justify-center mb-6 border border-primary/30 text-primary">
              <Zap className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-white mb-3">
              AI Reader Chuyên Sâu
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Nhận thông điệp cá nhân hóa sâu sắc từ AI được huấn luyện trên
              hàng ngàn phiên đọc bài Tarot chuyên nghiệp.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="p-8 rounded-2xl glass-card relative group overflow-hidden border border-border/50 hover:border-secondary/50 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Shield className="h-24 w-24 text-secondary" />
            </div>
            <div className="h-12 w-12 rounded-xl bg-secondary/20 flex items-center justify-center mb-6 border border-secondary/30 text-secondary">
              <Shield className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-white mb-3">
              Bộ Sưu Tập NFC Phygital
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Chạm thẻ Tarot vật lý vào điện thoại để mở khóa bộ hình ảnh kỹ
              thuật số (hologram) lộng lẫy và hiệu ứng đặc biệt.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="p-8 rounded-2xl glass-card relative group overflow-hidden border border-border/50 hover:border-accent/50 transition-colors">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
              <Sparkles className="h-24 w-24 text-accent" />
            </div>
            <div className="h-12 w-12 rounded-xl bg-accent/20 flex items-center justify-center mb-6 border border-accent/30 text-accent">
              <Sparkles className="h-6 w-6" />
            </div>
            <h3 className="text-xl font-serif font-bold text-white mb-3">
              Trải Nghiệm Đắm Chìm
            </h3>
            <p className="text-muted-foreground leading-relaxed">
              Giao diện Dark Mode lấy cảm hứng từ thần thoại Bắc Âu với hiệu ứng
              animation, âm thanh mượt mà theo từng cú chạm.
            </p>
          </div>
        </div>
      </section>
    </div>
  )
}
