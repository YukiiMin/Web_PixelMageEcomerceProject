import type { NextRequest } from 'next/server'
import { NextResponse } from 'next/server'

// Định nghĩa role middleware
const roleConfig: Record<string, string[]> = {
  '/admin': ['ADMIN'],
  '/staff': ['ADMIN', 'STAFF'],
}

// Hàm phụ để kiểm tra role từ token payload đơn giản (hoặc mock)
// Lưu ý: Middleware trên Edge chỉ có thể decode JWT payload cơ bản
function decodeJwt(token: string) {
  try {
    const base64Url = token.split('.')[1]
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/')
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join('')
    )
    return JSON.parse(jsonPayload)
  } catch (e) {
    return null
  }
}

export function middleware(request: NextRequest) {
  const token = request.cookies.get('pm_token')?.value
  const path = request.nextUrl.pathname

  // Nếu truy cập internal routes
  if (path.startsWith('/admin') || path.startsWith('/staff')) {
    if (!token) {
      return NextResponse.redirect(new URL('/auth/login', request.url))
    }

    // Decode token lấy role
    const payload = decodeJwt(token)
    const userRoles: string[] = payload?.roles || []

    // Check Role Access
    for (const [routePattern, allowedRoles] of Object.entries(roleConfig)) {
      if (path.startsWith(routePattern)) {
        const hasAccess = userRoles.some((role) => allowedRoles.includes(role))

        if (!hasAccess) {
          // Bị cấm -> đá về Marketplace (với FE là redirect unauthorized, nhưng ở đây đẩy về home)
          return NextResponse.redirect(new URL('/marketplace', request.url))
        }
      }
    }
  }

  return NextResponse.next()
}

// Chỉ định các route middleware nên chạy (Tối ưu performance)
export const config = {
  matcher: ['/admin/:path*', '/staff/:path*'],
}
