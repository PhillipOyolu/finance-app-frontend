import axios from "axios";
import type { ApiErrorResponse } from "../types/api";

export const formatErrorMessage = (err: unknown, fallbackMessage: string): string => {
    if (axios.isAxiosError<ApiErrorResponse>(err)) {
        const detail = err.response?.data?.detail;

        if (typeof detail === "string") {
            return detail;
        }

        if (Array.isArray(detail) && detail.length > 0) {
            // Handle FastAPI / Pydantic validation errors: [{ loc: [...], msg: "..." }]
            return detail.map((e) => e.msg).join(". ");
        }

        if (err.message === "Network Error") {
            return "Unable to connect to the server. Please check your network.";
        }
    }

    if (err instanceof Error) {
        return err.message;
    }

    return fallbackMessage;
};