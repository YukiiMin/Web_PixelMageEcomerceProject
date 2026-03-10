export function setCookie(name: string, value: string, days: number) {
	if (typeof window === "undefined") return;
	const date = new Date();
	date.setTime(date.getTime() + days * 24 * 60 * 60 * 1000);
	const expires = `expires=${date.toUTCString()}`;
	// biome-ignore lint/suspicious/noDocumentCookie: Standard cookie management for web application.
	document.cookie = `${name}=${value};${expires};path=/`;
}

export function getCookie(name: string) {
	if (typeof window === "undefined") return null;
	const nameEQ = `${name}=`;
	const ca = document.cookie.split(";");
	for (let i = 0; i < ca.length; i++) {
		let c = ca[i];
		while (c.charAt(0) === " ") c = c.substring(1, c.length);
		if (c.indexOf(nameEQ) === 0) return c.substring(nameEQ.length, c.length);
	}
	return null;
}

export function deleteCookie(name: string) {
	if (typeof window === "undefined") return;
	// biome-ignore lint/suspicious/noDocumentCookie: Standard cookie management for web application.
	document.cookie = `${name}=; Max-Age=-99999999; path=/`;
}

export function saveToken(token: string) {
	setCookie("pm_token", token, 7); // Token expires in 7 days
}

export function removeToken() {
	deleteCookie("pm_token");
}
