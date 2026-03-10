import { Eye, Hand, RefreshCcw, Save, Share2, Sparkles } from "lucide-react";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { useDrawTarotCard, useTarotSessionDetails } from "@/hooks/use-tarot";
import { useTarotStore } from "@/store/tarot-store";
import type { TarotReadingDetail } from "@/types/tarot";

export default function TarotSessionFlow() {
	const router = useRouter();
	const { id } = useParams();
	const store = useTarotStore();
	const sessionId =
		typeof id === "string" ? id : Array.isArray(id) ? id[0] : null;

	// These variables are no longer used based on the store.
	// const [topic, setTopic] = useState<TarotTopic>("LOVE");
	// const [spread, setSpread] = useState<TarotSpreadType>("SINGLE");
	// const [question, setQuestion] = useState("");

	// const selectedSpread = TAROT_SPREADS[spread]; // No longer used

	const [shufflingMsg, setShufflingMsg] = useState(
		"Đang xào bài... Hãy tập trung vào câu hỏi",
	);
	const [sessionCardsData, setSessionCardsData] = useState<
		TarotReadingDetail[]
	>([]);

	const drawCardMutation = useDrawTarotCard(sessionId);
	const { isLoading: isLoadingSession } = useTarotSessionDetails(sessionId);

	// Tổng cung bài (Mock 78 lá nếu EXPLORE, hoặc ít hơn nếu YOUR_DECK)
	const totalDeckCards = 22; // Rút ngẫu nhiên từ 22 lá Major Arcana mock UI
	const deckArray = Array.from({ length: totalDeckCards }, (_, i) => i);

	useEffect(() => {
		// Nếu vào thẳng URL mà chưa setup, đá về /tarot
		if (store.phase === "SETUP" || store.cardsToDraw === 0) {
			router.replace("/tarot");
			return;
		}

		if (store.phase === "SHUFFLING") {
			const msgs = [
				"Đang cảm nhận năng lượng...",
				"Đang xào bài...",
				"Hãy tập trung tĩnh tâm...",
			];
			let msgIdx = 0;
			const tId = setInterval(() => {
				msgIdx = (msgIdx + 1) % msgs.length;
				setShufflingMsg(msgs[msgIdx]);
			}, 1000);

			// Timeout for Shuffling phase (3 giây)
			const timeout = setTimeout(() => {
				clearInterval(tId);
				store.setPhase("SELECTING");
			}, 3000);

			return () => {
				clearTimeout(timeout);
				clearInterval(tId);
			};
		}

		if (store.phase === "SELECTING") {
			if (store.selectedCards.length === store.cardsToDraw) {
				// Tự động chuyển phase nếu chọn đủ lá
				setTimeout(() => store.setPhase("REVEALING"), 500);
			}
		}
	}, [
		store.phase,
		store.selectedCards.length,
		store.cardsToDraw,
		router,
		store,
	]);

	// Sync real id when going from random dummy testing OR check valid session
	useEffect(() => {
		if (sessionId && store.sessionId !== sessionId) {
			store.setSessionId(sessionId);
		}
	}, [sessionId, store]);

	// Handle Card Click
	const handleSelectCard = async (idx: number) => {
		if (store.phase !== "SELECTING" || drawCardMutation.isPending) return;

		try {
			if (!sessionId) return;

			// Select API Call
			const cardData = await drawCardMutation.mutateAsync({
				readingId: sessionId,
			});
			setSessionCardsData((prev) => [...prev, cardData]);

			store.addSelectedCard(idx);
		} catch (err: unknown) {
			const error = err as Error;
			alert(`Không nhận được tín hiệu lá bài: ${error.message || "Lỗi mạng"}`);
		}
	};

	// Loading State
	if (isLoadingSession) {
		return (
			<div className="flex flex-col items-center justify-center min-h-[85vh] text-center w-full px-4">
				<RefreshCcw className="w-16 h-16 text-primary animate-spin mb-6" />
				<h2 className="text-3xl font-serif text-white">
					Đang triệu hồi phiên trải bài...
				</h2>
			</div>
		);
	}

	// Render Shuffling UI
	if (store.phase === "SHUFFLING") {
		return (
			<div className="flex flex-col items-center justify-center min-h-[85vh] text-center w-full px-4">
				<RefreshCcw className="w-16 h-16 text-primary animate-spin mb-6" />
				<h2 className="text-3xl font-serif text-white animate-pulse">
					{shufflingMsg}
				</h2>
				<div className="mt-8 relative w-32 h-44 rounded-xl border-2 border-primary/50 shadow-[0_0_30px_rgba(212,184,87,0.3)] bg-card overflow-hidden">
					<div className="absolute inset-0 bg-primary/20 backdrop-blur-md animate-shimmer" />
					<div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
						<Sparkles className="w-8 h-8 text-primary opacity-50" />
					</div>
				</div>
			</div>
		);
	}

	// Common wrapper for Selecting, Revealing, Interpreting, Complete
	return (
		<div className="relative min-h-[85vh] w-full flex flex-col items-center pt-8 pb-24 px-4">
			{/* Background Orbs */}
			<div className="fixed top-20 right-0 w-[400px] h-[400px] bg-secondary/10 rounded-full blur-[100px] pointer-events-none" />
			<div className="fixed bottom-0 left-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[120px] pointer-events-none" />

			{/* Header Info */}
			<div className="relative z-10 w-full max-w-5xl flex justify-between items-center mb-8 bg-card/40 glass p-4 rounded-2xl border border-border/50">
				<div>
					<h2 className="text-lg font-serif text-white">
						Chủ đề: {store.topic}
					</h2>
					{store.question && (
						<p className="text-sm text-muted-foreground line-clamp-1 italic">
							Q: {store.question}
						</p>
					)}
				</div>
				<div className="text-right">
					<span className="text-xs text-primary font-medium tracking-widest uppercase bg-primary/10 px-3 py-1 rounded-full border border-primary/30">
						{store.phase === "SELECTING"
							? "BƯỚC CHỌN LÁ BÀI"
							: store.phase === "REVEALING"
								? "LẬT BÀI"
								: store.phase === "INTERPRETING"
									? "GIẢI MÃ AI"
									: "HOÀN TẤT"}
					</span>
				</div>
			</div>

			{/* Main Content Area */}
			<div className="w-full max-w-5xl relative z-10 flex flex-col items-center gap-8">
				{/* ----- PHASE 2: SELECTING ----- */}
				{store.phase === "SELECTING" && (
					<div className="w-full text-center space-y-6 animate-fade-in-up">
						<h3 className="text-2xl font-serif font-bold text-white flex items-center justify-center gap-2">
							<Hand className="w-5 h-5 text-primary" /> Rút {store.cardsToDraw}{" "}
							lá bài
						</h3>

						{/* The Deck Spread out */}
						<div className="flex flex-wrap justify-center gap-2 max-w-4xl mx-auto py-8">
							{deckArray.map((idx) => {
								const isSelected = store.selectedCards.includes(idx);
								return (
									<button
										type="button"
										key={idx}
										disabled={
											isSelected ||
											store.selectedCards.length >= store.cardsToDraw
										}
										onClick={() => handleSelectCard(idx)}
										className={`
                      w-12 h-[72px] sm:w-16 sm:h-24 md:w-20 md:h-32 rounded-md border
                      transition-all duration-300 ease-out
                      ${isSelected ? "opacity-0 scale-50 -translate-y-10" : "opacity-100 hover:-translate-y-4 hover:shadow-[0_0_15px_rgba(212,184,87,0.5)] cursor-pointer touch-manipulation"}
                      ${isSelected ? "border-primary" : "border-primary/30 bg-card"}
                    `}
										style={{
											backgroundImage: isSelected
												? "none"
												: "repeating-linear-gradient(45deg, rgba(212,184,87,0.05) 0px, rgba(212,184,87,0.05) 2px, transparent 2px, transparent 4px)",
											boxShadow: "inset 0 0 10px rgba(0,0,0,0.8)",
										}}
									>
										{!isSelected && (
											<Sparkles className="w-3 h-3 text-primary/30 mx-auto opacity-50" />
										)}
									</button>
								);
							})}
						</div>
						<p className="text-sm text-muted-foreground italic mt-4">
							Hãy để trực giác dẫn lối bàn tay bạn...
						</p>
					</div>
				)}

				{/* ----- PHASE 3/4/5: REVEALING / INTERPRETING / COMPLETE ----- */}
				{store.phase !== "SELECTING" && (
					<div className="w-full space-y-8 animate-fade-in-up">
						{/* Selected Cards Layout */}
						<div className="flex flex-wrap justify-center gap-4 sm:gap-8">
							{store.selectedCards.map((cardIdx, i) => {
								const cardDetails = sessionCardsData[i]?.card; // If API returns {..., card: { imageUrl, name, position... }}
								const isUpright = sessionCardsData[i]?.isUpright !== false; // Default true if not provided

								return (
									<div
										key={cardIdx}
										className="flex flex-col items-center gap-4"
									>
										<div
											className={`w-32 h-48 sm:w-48 sm:h-72 rounded-xl border border-primary/50 bg-card glow-gold flex flex-col items-center justify-center relative overflow-hidden`}
										>
											{/* Mock or Real Card UI */}
											<div className="absolute inset-0 bg-secondary/10 pointer-events-none" />
											{store.phase === "REVEALING" ||
											store.phase === "INTERPRETING" ||
											store.phase === "COMPLETE" ? (
												cardDetails?.imageUrl ? (
													<div className="relative w-full h-full">
														<Image
															src={cardDetails.imageUrl}
															alt={cardDetails.name || "Thẻ bài Tarot"}
															fill
															className={`object-cover transition-transform duration-1000 ${!isUpright ? "rotate-180" : ""}`}
														/>
													</div>
												) : (
													<>
														<Eye className="w-12 h-12 text-primary opacity-20 mb-2" />
														<span className="text-xs font-serif text-primary/70">
															Lá số {i + 1}
														</span>
													</>
												)
											) : null}

											{/* Revealing overlay */}
											{store.phase === "REVEALING" && (
												<div
													className="absolute inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center animate-fade-out"
													style={{
														animationDelay: `${i * 0.8}s`,
														animationFillMode: "forwards",
													}}
												>
													<Sparkles className="w-8 h-8 text-white animate-spin" />
												</div>
											)}
										</div>
										{/* Card Name Mock or Real */}
										<div className="text-center font-serif text-sm h-10 w-full">
											{store.phase !== "SELECTING" &&
												store.phase !== "SHUFFLING" && (
													<div
														className="animate-fade-in-up"
														style={{
															animationDelay: `${i * 0.8 + 0.5}s`,
															animationFillMode: "both",
														}}
													>
														<p className="text-primary font-bold line-clamp-1">
															{cardDetails?.name || "Vẻ Đẹp Bí Ẩn"}
														</p>
														<p className="text-muted-foreground text-xs uppercase tracking-wider scale-90">
															{isUpright ? "Upright" : "Reversed"}
														</p>
													</div>
												)}
										</div>
									</div>
								);
							})}
						</div>

						{/* Interpretation Panel - Streaming Text Simulation */}
						{(store.phase === "INTERPRETING" || store.phase === "COMPLETE") && (
							<div className="w-full max-w-3xl mx-auto mt-8 bg-card/60 glass p-6 sm:p-8 rounded-2xl border border-border/50 shadow-lg relative">
								<h3 className="text-xl font-serif text-primary border-b border-primary/20 pb-4 mb-4 flex items-center gap-2">
									<Sparkles className="w-5 h-5" /> Divine AI Phân Tích
								</h3>
								<div className="space-y-4 text-sm sm:text-base leading-relaxed text-muted-foreground">
									{store.phase === "INTERPRETING" ? (
										<p className="animate-pulse text-primary/70">
											Đang tổng hợp thông điệp từ vũ trụ...
										</p>
									) : (
										<div className="space-y-4 animate-fade-in-up text-white">
											<p>
												Với trải bài này, các ngài muốn nhắn nhủ bạn rằng hy
												vọng luôn tồn tại ở nơi tăm tối nhất.
											</p>
											<p>
												Lá The Star mang năng lượng của sự chữa lành tâm linh.
												Hãy giữ cho tinh thần trong trẻo và tin vào những điều
												tốt đẹp đang tới trong chuyện{" "}
												<strong>{store.topic}</strong>.
											</p>
										</div>
									)}
								</div>
							</div>
						)}

						{/* Phase Transition Button for UI Mocking Only */}
						{store.phase === "REVEALING" && (
							<div className="flex justify-center mt-8">
								<Button
									onClick={() => store.setPhase("INTERPRETING")}
									className="bg-primary/20 text-primary border border-primary/50 hover:bg-primary/30"
								>
									Bắt Đầu Giải Mã (Mock)
								</Button>
							</div>
						)}
						{store.phase === "INTERPRETING" && (
							<div className="flex justify-center mt-4">
								<Button
									variant="ghost"
									onClick={() => store.setPhase("COMPLETE")}
									className="text-muted-foreground text-xs"
								>
									(Mock hoàn tất Stream)
								</Button>
							</div>
						)}

						{/* CTA Complete */}
						{store.phase === "COMPLETE" && (
							<div className="flex flex-col sm:flex-row justify-center items-center gap-4 mt-8 pt-6 border-t border-border/50 max-w-2xl mx-auto animate-fade-in-up">
								<Button className="w-full sm:w-auto glow-gold bg-primary text-primary-foreground hover:bg-primary/90">
									<Save className="w-4 h-4 mr-2" /> Lưu Kết Quả
								</Button>
								<Button
									variant="outline"
									className="w-full sm:w-auto glass border-border hover:bg-white/5"
								>
									<Share2 className="w-4 h-4 mr-2 text-secondary" /> Chia Sẻ
								</Button>
								<Button
									variant="ghost"
									onClick={store.resetSession}
									className="w-full sm:w-auto text-muted-foreground"
								>
									<RefreshCcw className="w-4 h-4 mr-2" /> Trải Bài Mới
								</Button>
							</div>
						)}
					</div>
				)}
			</div>

			{/* Footer "Selected Slots" during SELECTING */}
			{store.phase === "SELECTING" && (
				<div className="fixed bottom-0 left-0 right-0 p-4 sm:p-6 bg-background/80 glass border-t border-border/50 z-20 flex justify-center">
					<div className="flex items-center gap-4">
						{Array.from({ length: store.cardsToDraw }, (_, i) => {
							const filled = i < store.selectedCards.length;
							return (
								<div
									// biome-ignore lint/suspicious/noArrayIndexKey: Placeholder slots for card drawing.
									key={`slot-${i}`}
									className={`w-12 h-16 sm:w-16 sm:h-24 rounded-lg border-2 flex items-center justify-center transition-all ${
										filled
											? "border-primary bg-primary/20 shadow-[0_0_15px_rgba(212,184,87,0.3)]"
											: "border-border/50 border-dashed bg-card/50"
									}`}
								>
									{filled && (
										<Sparkles className="w-4 h-4 text-primary animate-pulse" />
									)}
								</div>
							);
						})}
					</div>
				</div>
			)}
		</div>
	);
}
