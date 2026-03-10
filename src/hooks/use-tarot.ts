import { useMutation, useQuery } from "@tanstack/react-query";
import { fetchApi } from "@/lib/api-client";

import type {
	TarotMode,
	TarotReadingDetail,
	TarotSession,
	TarotSpreadType,
	TarotTopic,
} from "@/types/tarot";

export interface StartReadingRequest {
	topic: TarotTopic;
	spreadType: TarotSpreadType;
	mode: TarotMode;
	question?: string;
}

export type TarotSessionResponse = TarotSession;

export function useStartTarotSession() {
	return useMutation({
		mutationFn: (data: StartReadingRequest) =>
			fetchApi<TarotSessionResponse>("/api/tarot/readings/start", {
				method: "POST",
				body: JSON.stringify(data),
			}),
	});
}

export function useDrawTarotCard(_sessionId: string | null) {
	return useMutation({
		mutationFn: (data: { readingId: string; userInventoryId?: number }) => {
			// API expects id in path. The payload may contain userInventoryId if YOUR_DECK
			return fetchApi<TarotReadingDetail>(
				`/api/tarot/readings/${data.readingId}/draw`,
				{
					method: "POST",
					body: JSON.stringify({ userInventoryId: data.userInventoryId }),
				},
			);
		},
	});
}

// Lấy thông tin session
export function useTarotSessionDetails(sessionId: string | null) {
	return useQuery({
		queryKey: ["tarotSession", sessionId],
		queryFn: () => fetchApi<TarotSession>(`/api/tarot/readings/${sessionId}`),
		enabled: !!sessionId,
	});
}
