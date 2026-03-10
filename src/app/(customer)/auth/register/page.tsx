import { Button } from '@/components/ui/button'
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { ArrowLeft, Sparkles } from 'lucide-react'
import Link from 'next/link'

export default function RegisterPage() {
  return (
    <div className="flex min-h-[85vh] w-full items-center justify-center px-4 py-8">
      <Card className="w-full max-w-lg glass-card border-primary/20 shadow-[0_0_40px_-10px_rgba(212,184,87,0.2)]">
        <CardHeader className="space-y-4 text-center pb-6">
          <div className="flex justify-start w-full -mt-2">
            <Link
              href="/auth/login"
              className="text-muted-foreground hover:text-primary transition-colors flex items-center text-sm"
            >
              <ArrowLeft className="mr-1 h-4 w-4" />
              Quay lại
            </Link>
          </div>
          <div className="mx-auto bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center border border-primary/30 mt-[-20px]">
            <Sparkles className="h-8 w-8 text-primary" />
          </div>
          <div className="space-y-2">
            <CardTitle className="text-3xl font-serif tracking-tight text-white">
              Tạo tài khoản mới
            </CardTitle>
            <CardDescription className="text-muted-foreground text-sm">
              Gia nhập vào hội kín những nhà thám hiểm Tarot
            </CardDescription>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <Button
            variant="outline"
            className="w-full glass border-border/50 h-12 relative overflow-hidden group"
          >
            <div className="absolute inset-0 bg-white/5 opacity-0 group-hover:opacity-100 transition-opacity" />
            <svg className="mr-2 h-5 w-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
              <path d="M1 1h22v22H1z" fill="none" />
            </svg>
            Đăng ký bằng Google
          </Button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-border" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground font-medium">
                Hoặc đăng ký bằng mail
              </span>
            </div>
          </div>

          <form className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label
                  htmlFor="firstName"
                  className="text-muted-foreground font-medium"
                >
                  Tên
                </Label>
                <Input
                  id="firstName"
                  placeholder="Van"
                  className="bg-background/50 border-border/50 focus:border-primary/50 h-11"
                />
              </div>
              <div className="space-y-2">
                <Label
                  htmlFor="lastName"
                  className="text-muted-foreground font-medium"
                >
                  Họ
                </Label>
                <Input
                  id="lastName"
                  placeholder="A"
                  className="bg-background/50 border-border/50 focus:border-primary/50 h-11"
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="email"
                className="text-muted-foreground font-medium"
              >
                Email
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="mage@example.com"
                className="bg-background/50 border-border/50 focus:border-primary/50 h-11"
              />
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="password"
                className="text-muted-foreground font-medium"
              >
                Mật khẩu
              </Label>
              <Input
                id="password"
                type="password"
                className="bg-background/50 border-border/50 focus:border-primary/50 h-11"
              />
              <p className="text-xs text-muted-foreground pt-1">
                Ít nhất 8 ký tự, bao gồm chữ và số
              </p>
            </div>

            <div className="space-y-2">
              <Label
                htmlFor="confirmPassword"
                className="text-muted-foreground font-medium"
              >
                Xác nhận mật khẩu
              </Label>
              <Input
                id="confirmPassword"
                type="password"
                className="bg-background/50 border-border/50 focus:border-primary/50 h-11"
              />
            </div>

            <Button className="w-full bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-[1.02] transition-all h-12 font-medium mt-2">
              Hoàn tất đăng ký
            </Button>
          </form>
        </CardContent>
        <CardFooter className="justify-center border-t border-border/50 pt-6">
          <p className="text-sm text-center text-muted-foreground max-w-xs mx-auto">
            Bằng việc đăng ký, bạn đồng ý với{' '}
            <Link href="/terms" className="text-primary hover:underline">
              Điều khoản
            </Link>{' '}
            và{' '}
            <Link href="/privacy" className="text-primary hover:underline">
              Chính sách bảo mật
            </Link>{' '}
            của PixelMage.
          </p>
        </CardFooter>
      </Card>
    </div>
  )
}
