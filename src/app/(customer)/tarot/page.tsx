'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import {
  TarotMode,
  TarotSpreadType,
  TarotTopic,
  useTarotStore,
} from '@/store/tarot-store'
import {
  ArrowRight,
  Briefcase,
  Coins,
  Heart,
  Layers,
  LayoutGrid,
  Sparkles,
  Star,
} from 'lucide-react'
import { useRouter } from 'next/navigation'
import { useState } from 'react'

export default function TarotSetupPage() {
  const router = useRouter()
  const setSetup = useTarotStore((state) => state.setSetup)

  const [mode, setMode] = useState<TarotMode>('EXPLORE')
  const [topic, setTopic] = useState<TarotTopic>('GENERAL')
  const [spread, setSpread] = useState<TarotSpreadType>('SINGLE')
  const [question, setQuestion] = useState('')

  const topics: { id: TarotTopic; label: string; icon: any; desc: string }[] = [
    {
      id: 'GENERAL',
      label: 'Tổng Quan',
      icon: Star,
      desc: 'Định hướng chung trong cuộc sống',
    },
    {
      id: 'LOVE',
      label: 'Tình Duyên',
      icon: Heart,
      desc: 'Mối quan hệ và nửa kia',
    },
    {
      id: 'CAREER',
      label: 'Sự Nghiệp',
      icon: Briefcase,
      desc: 'Công việc và thăng tiến',
    },
    {
      id: 'FINANCE',
      label: 'Tài Chính',
      icon: Coins,
      desc: 'Tiền bạc và đầu tư',
    },
  ]

  const spreads: {
    id: TarotSpreadType
    label: string
    cards: number
    desc: string
  }[] = [
    {
      id: 'SINGLE',
      label: '1 Lá (Gợi Ý Nhanh)',
      cards: 1,
      desc: 'Giải đáp ngắn gọn, trực diện',
    },
    {
      id: 'THREE_CARD',
      label: '3 Lá (Quá Khứ - Hiện Tại - Tương Lai)',
      cards: 3,
      desc: 'Phân tích đa chiều sự việc',
    },
    {
      id: 'CELTIC_CROSS',
      label: 'Thập Giá Celtic (10 Lá)',
      cards: 10,
      desc: 'Thấu hiểu sâu thẳm toàn cảnh',
    },
  ]

  const handleStartSession = () => {
    const selectedSpread = spreads.find((s) => s.id === spread)
    if (!selectedSpread) return

    // Lưu vào Zustand
    setSetup({
      mode,
      topic,
      spreadType: spread,
      question: question.trim(),
      cardsToDraw: selectedSpread.cards,
    })

    // Điều hướng vào Session Flow. Tạm thời dùng dummy ID.
    // Sau này thay thành POST API lấy ID thật.
    const mockSessionId = 'session_' + Math.floor(Math.random() * 1000000)
    router.push(`/tarot/session/${mockSessionId}`)
  }

  return (
    <div className="flex flex-col items-center w-full min-h-[90vh] py-16 px-4">
      {/* Background Decor */}
      <div className="fixed top-20 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="fixed bottom-0 left-0 w-[600px] h-[600px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-4xl space-y-8">
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-serif font-bold text-white drop-shadow-md">
            Thiết Lập Vận Mệnh
          </h1>
          <p className="text-muted-foreground text-lg">
            Khép hờ tĩnh tâm, đặt ra câu hỏi và chọn cách các ngài cất tiếng
          </p>
        </div>

        <Card className="glass-card border-primary/20 bg-card/40">
          <CardHeader className="text-center">
            <div className="flex justify-center gap-4 border-b border-border/50 pb-6">
              <button
                onClick={() => setMode('EXPLORE')}
                className={`flex-1 py-3 px-6 rounded-xl transition-all font-medium flex items-center justify-center gap-2 ${
                  mode === 'EXPLORE'
                    ? 'bg-primary/20 text-primary border border-primary/50 glow-gold'
                    : 'text-muted-foreground hover:bg-muted/50'
                }`}
              >
                <LayoutGrid className="w-5 h-5" /> Khám Phá Mãnh Liệt (78 Lá)
              </button>
              <button
                onClick={() => setMode('YOUR_DECK')}
                className={`flex-1 py-3 px-6 rounded-xl transition-all font-medium flex items-center justify-center gap-2 ${
                  mode === 'YOUR_DECK'
                    ? 'bg-secondary/20 text-secondary border border-secondary/50 glow-purple'
                    : 'text-muted-foreground hover:bg-muted/50'
                }`}
              >
                <Layers className="w-5 h-5" /> Bộ Bài Của Bạn (Sở Hữu)
              </button>
            </div>
          </CardHeader>

          <CardContent className="space-y-8 mt-4">
            {/* Topic Selection */}
            <div className="space-y-4">
              <Label className="text-lg font-serif">
                1. Chọn Lĩnh Vực Cần Hỏi
              </Label>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {topics.map((t) => (
                  <button
                    key={t.id}
                    onClick={() => setTopic(t.id)}
                    className={`p-4 rounded-xl border flex flex-col items-center justify-center gap-3 transition-colors ${
                      topic === t.id
                        ? 'bg-primary/10 border-primary text-primary shadow-[inset_0_0_20px_rgba(212,184,87,0.1)]'
                        : 'bg-muted/30 border-border/50 hover:border-primary/50 text-muted-foreground'
                    }`}
                  >
                    <t.icon
                      className={`w-8 h-8 ${topic === t.id ? 'text-primary' : ''}`}
                    />
                    <div className="text-center">
                      <div className="font-semibold">{t.label}</div>
                      <div className="text-xs opacity-70 line-clamp-1">
                        {t.desc}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Input Question */}
            <div className="space-y-4">
              <Label htmlFor="question" className="text-lg font-serif">
                2. Điều Gì Khiến Bạn Bận Lòng?
              </Label>
              <Textarea
                id="question"
                placeholder="Ví dụ: Công việc sắp tới của tôi có tiến triển tốt không? (Tùy chọn)"
                className="resize-none h-24 bg-background/50 border-border/50 focus:border-primary/50"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
              />
            </div>

            {/* Spread Selection */}
            <div className="space-y-4">
              <Label className="text-lg font-serif">3. Chọn Trải Bài</Label>
              <div className="flex flex-col gap-3">
                {spreads.map((s) => (
                  <button
                    key={s.id}
                    onClick={() => setSpread(s.id)}
                    className={`p-4 rounded-xl border flex justify-between items-center transition-colors text-left ${
                      spread === s.id
                        ? 'bg-primary/10 border-primary text-primary shadow-[inset_0_0_20px_rgba(212,184,87,0.1)]'
                        : 'bg-muted/30 border-border/50 hover:border-primary/50'
                    }`}
                  >
                    <div>
                      <div className="font-semibold text-white">{s.label}</div>
                      <div
                        className={`text-sm ${spread === s.id ? 'text-primary/80' : 'text-muted-foreground'}`}
                      >
                        {s.desc}
                      </div>
                    </div>
                    <div
                      className={`w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm ${
                        spread === s.id
                          ? 'bg-primary text-primary-foreground'
                          : 'bg-muted text-muted-foreground'
                      }`}
                    >
                      {s.cards}
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </CardContent>

          <CardFooter className="pt-6 pb-8 px-6 flex-col items-center border-t border-border/50 mt-4">
            <Button
              size="lg"
              className="w-full h-14 text-lg font-semibold bg-primary text-primary-foreground hover:bg-primary/90 glow-gold transition-all"
              onClick={handleStartSession}
            >
              <Sparkles className="w-5 h-5 mr-2" />
              Khởi Thức Tarot
              <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <p className="text-xs text-muted-foreground mt-4 text-center max-w-md">
              Mọi tiên tri đều mang tính chất tham khảo, hãy lắng nghe trực giác
              và quyết định bằng lý trí của chính mình.
            </p>
          </CardFooter>
        </Card>
      </div>
    </div>
  )
}
