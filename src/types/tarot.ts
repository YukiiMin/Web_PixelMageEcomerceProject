export type Role = "CUSTOMER" | "ADMIN" | "STAFF";

export type TarotMode = "EXPLORE" | "YOUR_DECK";
export type TarotTopic = "GENERAL" | "LOVE" | "CAREER" | "FINANCE";
export type TarotSpreadType = "SINGLE" | "THREE_CARD" | "CELTIC_CROSS";

export interface TarotCardBase {
	id: number;
	name: string;
	imageUrl: string;
	description?: string;
}

export interface TarotReadingDetail {
	id?: number;
	card: TarotCardBase;
	isUpright: boolean;
	position: number;
}

export interface TarotSession {
	id: string;
	mode: TarotMode;
	topic: TarotTopic;
	spreadType: TarotSpreadType;
	question?: string;
	cardsToDraw: number;
	status: "IN_PROGRESS" | "COMPLETED";
	details: TarotReadingDetail[];
}
