import { Loader2, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
	Card,
	CardContent,
	CardDescription,
	CardFooter,
	CardHeader,
	CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { fetchApi } from "@/lib/api-client";
import { saveToken } from "@/lib/auth-utils";
import { type Role, useAuthStore } from "@/store/auth-store";

interface LoginResponse {
	token: string;
	accountId?: number;
	id?: number;
	email: string;
	firstName: string;
	lastName: string;
	roles: Role[];
	imageUrl?: string;
}

export default function LoginPage() {
	const router = useRouter();
	const { setUser } = useAuthStore();

	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [error, setError] = useState("");
	const [isLoading, setIsLoading] = useState(false);

	const handleLogin = async (e: React.FormEvent) => {
		e.preventDefault();
		setError("");
		setIsLoading(true);

		try {
			// POST mapping for login: Returns { data: { token: string, accountId, email... } }
			const res = await fetchApi<LoginResponse>("/api/accounts/login", {
				method: "POST",
				body: JSON.stringify({ email, password }),
			});

			saveToken(res.token); // JWT token

			setUser({
				accountId: (res.accountId || res.id) as number,
				email: res.email || email,
				firstName: res.firstName || "User",
				lastName: res.lastName || "",
				roles: res.roles || ["CUSTOMER"],
				imageUrl: res.imageUrl,
			});

			// Redirect based on role or back to previous page
			if (res.roles?.includes("ADMIN")) {
				router.push("/admin");
			} else if (res.roles?.includes("STAFF")) {
				router.push("/staff");
			} else {
				router.push("/");
			}
		} catch (err: unknown) {
			const error = err as Error;
			setError(error.message || "Sai thông tin đăng nhập");
		} finally {
			setIsLoading(false);
		}
	};

	return (
		<div className="flex h-[80vh] w-full items-center justify-center px-4">
			<Card className="w-full max-w-md glass-card border-primary/20 shadow-[0_0_40px_-10px_rgba(212,184,87,0.2)]">
				<CardHeader className="space-y-4 text-center pb-6">
					<div className="mx-auto bg-primary/20 w-16 h-16 rounded-full flex items-center justify-center border border-primary/30">
						<Sparkles className="h-8 w-8 text-primary" />
					</div>
					<div className="space-y-2">
						<CardTitle className="text-3xl font-serif tracking-tight text-white">
							Đăng nhập
						</CardTitle>
						<CardDescription className="text-muted-foreground text-sm">
							Khám phá bí mật vũ trụ với tài khoản PixelMage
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
							<title>Google</title>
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
						Tiếp tục với Google
					</Button>

					<div className="relative">
						<div className="absolute inset-0 flex items-center">
							<span className="w-full border-t border-border" />
						</div>
						<div className="relative flex justify-center text-xs uppercase">
							<span className="bg-card px-2 text-muted-foreground font-medium">
								Hoặc
							</span>
						</div>
					</div>

					<form className="space-y-4" onSubmit={handleLogin}>
						{error && (
							<div className="p-3 rounded bg-destructive/20 border border-destructive/50 text-destructive text-sm text-center">
								{error}
							</div>
						)}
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
								className="bg-background/50 border-border/50 focus:border-primary/50 h-12"
								value={email}
								onChange={(e) => setEmail(e.target.value)}
								required
							/>
						</div>
						<div className="space-y-2">
							<div className="flex items-center justify-between">
								<Label
									htmlFor="password"
									className="text-muted-foreground font-medium"
								>
									Mật khẩu
								</Label>
								<Link
									href="/auth/forgot"
									className="text-sm font-medium text-primary hover:underline"
								>
									Quên mật khẩu?
								</Link>
							</div>
							<Input
								id="password"
								type="password"
								className="bg-background/50 border-border/50 focus:border-primary/50 h-12"
								value={password}
								onChange={(e) => setPassword(e.target.value)}
								required
							/>
						</div>
						<Button
							type="submit"
							disabled={isLoading}
							className="w-full bg-primary text-primary-foreground hover:bg-primary/90 hover:scale-[1.02] transition-all h-12 font-medium"
						>
							{isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
							Đăng nhập
						</Button>
					</form>
				</CardContent>
				<CardFooter className="justify-center border-t border-border/50 pt-6">
					<p className="text-sm text-muted-foreground">
						Chưa có tài khoản?{" "}
						<Link
							href="/auth/register"
							className="font-medium text-primary hover:text-primary-dark transition-colors hover:underline"
						>
							Đăng ký ngay
						</Link>
					</p>
				</CardFooter>
			</Card>
		</div>
	);
}
