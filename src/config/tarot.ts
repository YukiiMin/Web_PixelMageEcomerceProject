import { Briefcase, Coins, Heart, Star } from "lucide-react";
import type { TarotSpreadType, TarotTopic } from "@/types/tarot";

export const TAROT_TOPICS = [
	{
		id: "GENERAL" as TarotTopic,
		label: "Tổng Quan",
		icon: Star,
		desc: "Định hướng chung trong cuộc sống",
	},
	{
		id: "LOVE" as TarotTopic,
		label: "Tình Duyên",
		icon: Heart,
		desc: "Mối quan hệ và nửa kia",
	},
	{
		id: "CAREER" as TarotTopic,
		label: "Sự Nghiệp",
		icon: Briefcase,
		desc: "Công việc và thăng tiến",
	},
	{
		id: "FINANCE" as TarotTopic,
		label: "Tài Chính",
		icon: Coins,
		desc: "Tiền bạc và đầu tư",
	},
];

export const TAROT_SPREADS = {
	SINGLE: {
		id: "SINGLE" as TarotSpreadType,
		label: "1 Lá (Gợi Ý Nhanh)",
		cards: 1,
		desc: "Giải đáp ngắn gọn, trực diện",
	},
	THREE_CARD: {
		id: "THREE_CARD" as TarotSpreadType,
		label: "3 Lá (Quá Khứ - Hiện Tại - Tương Lai)",
		cards: 3,
		desc: "Phân tích đa chiều sự việc",
	},
	CELTIC_CROSS: {
		id: "CELTIC_CROSS" as TarotSpreadType,
		label: "Thập Giá Celtic (10 Lá)",
		cards: 10,
		desc: "Thấu hiểu sâu thẳm toàn cảnh",
	},
};

export const SPREADS_LIST = Object.values(TAROT_SPREADS);
