'use client'

import { Button } from '@/components/ui/button'
import {
  Sheet,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet'
import { useAuthStore } from '@/store/auth-store'
import { VisuallyHidden } from '@radix-ui/react-visually-hidden'
import {
  Bell,
  BookOpen,
  Layers,
  Menu,
  ShoppingBag,
  Sparkles,
  User,
} from 'lucide-react'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const navLinks = [
  { href: '/marketplace', label: 'Marketplace', icon: ShoppingBag },
  { href: '/tarot', label: 'Tarot', icon: BookOpen },
  { href: '/my-cards', label: 'My Cards', icon: Layers },
]

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { isAuthenticated, user, checkAuth, logout } = useAuthStore()
  const [isMounted, setIsMounted] = useState(false)

  useEffect(() => {
    let mounted = true
    if (mounted) {
      setIsMounted(true)
      checkAuth()
    }
    return () => {
      mounted = false
    }
  }, [checkAuth])

  // Prevent hydration mismatch
  if (!isMounted)
    return (
      <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50 h-16" />
    )

  return (
    <header className="fixed top-0 left-0 right-0 z-50 glass border-b border-border/50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="relative">
              <Sparkles className="h-8 w-8 text-primary animate-pulse" />
              <div className="absolute inset-0 blur-lg bg-primary/30 animate-pulse" />
            </div>
            <span className="font-serif text-xl font-semibold bg-gradient-gold bg-clip-text text-transparent">
              PixelMage
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center gap-2 px-4 py-2 rounded-lg text-muted-foreground hover:text-foreground hover:bg-muted/50 transition-colors"
              >
                <link.icon className="h-4 w-4" />
                <span>{link.label}</span>
              </Link>
            ))}
          </nav>

          {/* Right side */}
          <div className="flex items-center gap-2">
            {isAuthenticated ? (
              <>
                <Button
                  variant="ghost"
                  size="icon"
                  className="hidden sm:flex relative"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-primary" />
                </Button>
                <Link href="/profile">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="hidden sm:flex"
                  >
                    <div className="h-8 w-8 rounded-full bg-linear-to-br from-primary to-secondary flex items-center justify-center text-sm font-medium text-primary-foreground">
                      {user?.firstName?.[0] || 'U'}
                    </div>
                  </Button>
                </Link>
              </>
            ) : (
              <div className="hidden sm:flex items-center gap-2">
                <Link href="/auth/login">
                  <Button variant="ghost">Đăng nhập</Button>
                </Link>
                <Link href="/auth/register">
                  <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Đăng ký
                  </Button>
                </Link>
              </div>
            )}

            {/* Mobile menu */}
            <Sheet open={isOpen} onOpenChange={setIsOpen}>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden">
                  <Menu className="h-5 w-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-70 bg-card border-border">
                <VisuallyHidden>
                  <SheetTitle>Menu Navigation</SheetTitle>
                </VisuallyHidden>
                <div className="flex flex-col gap-4 mt-8">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 transition-colors"
                    >
                      <link.icon className="h-5 w-5 text-primary" />
                      <span>{link.label}</span>
                    </Link>
                  ))}
                  <div className="border-t border-border my-2" />
                  {isAuthenticated ? (
                    <Link
                      href="/profile"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center gap-3 px-4 py-3 rounded-lg text-foreground hover:bg-muted/50 transition-colors"
                    >
                      <User className="h-5 w-5 text-primary" />
                      <span>Tài khoản ({user?.firstName || 'Mage'})</span>
                    </Link>
                  ) : (
                    <>
                      <Link href="/auth/login" onClick={() => setIsOpen(false)}>
                        <Button variant="outline" className="w-full">
                          Đăng nhập
                        </Button>
                      </Link>
                      <Link
                        href="/auth/register"
                        onClick={() => setIsOpen(false)}
                      >
                        <Button className="w-full bg-primary text-primary-foreground">
                          Đăng ký
                        </Button>
                      </Link>
                    </>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  )
}
