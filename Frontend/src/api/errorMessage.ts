import axios from "axios";

type ApiErrorBody = {
	detail?: unknown;
	message?: unknown;
};

const formatDetail = (detail: unknown): string | null => {
	if (typeof detail === "string" && detail.trim()) return detail;
	if (Array.isArray(detail)) {
		const messages = detail
			.map((item) => {
				if (typeof item === "string") return item;
				if (item && typeof item === "object" && "msg" in item) {
					return String(item.msg);
				}
				return null;
			})
			.filter((message): message is string => Boolean(message));
		return messages.length ? messages.join("; ") : null;
	}
	return null;
};

export const getApiErrorMessage = (error: unknown, fallback: string): string => {
	if (!axios.isAxiosError<ApiErrorBody>(error)) return fallback;

	const status = error.response?.status;
	const detail = formatDetail(error.response?.data?.detail)
		?? formatDetail(error.response?.data?.message)
		?? error.message;

	return status ? `${status}: ${detail}` : detail || fallback;
};
