import { getCookie } from "./auth-utils";

const API_URL = process.env.NEXT_PUBLIC_API_URL || ""; // Local url without prefix due to proxy

export interface ResponseBase<T> {
	statusCode: number;
	message: string;
	data: T;
	timestamp: string;
}

export async function fetchApi<T>(
	endpoint: string,
	options: RequestInit = {},
): Promise<T> {
	const token = getCookie("pm_token");

	const headers = new Headers(options.headers);
	if (!headers.has("Content-Type")) {
		headers.set("Content-Type", "application/json");
	}

	if (token) {
		headers.set("Authorization", `Bearer ${token}`);
	}

	// Handle prefixing API base URL
	const url = endpoint.startsWith("http") ? endpoint : `${API_URL}${endpoint}`;

	const response = await fetch(url, {
		...options,
		headers,
	});

	const isJson = response.headers
		.get("content-type")
		?.includes("application/json");
	const result = isJson ? await response.json() : await response.text();

	if (!response.ok) {
		throw new Error(result.message || "API Request Failed");
	}

	// Unwrap ResponseBase<T> structure from BE
	if (
		result &&
		typeof result === "object" &&
		"statusCode" in result &&
		"data" in result
	) {
		return (result as ResponseBase<T>).data;
	}

	return result as T;
}
