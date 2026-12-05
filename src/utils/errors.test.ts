import { describe, it, expect } from "vitest";
import { AxiosError } from "axios";
import { formatErrorMessage } from "./errors";

describe("formatErrorMessage", () => {
    const fallback = "Something went wrong";

    it("extracts a readable string from a FastAPI 422 validation array", () => {
        const mockError = {
            isAxiosError: true,
            response: {
                status: 422,
                data: {
                    detail: [
                        {
                            loc: ["body", "amount"],
                            msg: "Input should be greater than 0",
                            type: "greater_than",
                        },
                    ],
                },
            },
        } as unknown as AxiosError;

        const result = formatErrorMessage(mockError, fallback);

        expect(typeof result).toBe("string");
        expect(result).toContain("Input should be greater than 0");
    });

    it("returns the detail string directly for standard 400/401 errors", () => {
        const mockError = {
            isAxiosError: true,
            response: {
                status: 401,
                data: { detail: "Invalid email or password" },
            },
        } as unknown as AxiosError;

        expect(formatErrorMessage(mockError, fallback)).toBe("Invalid email or password");
    });

    it("returns the error message for standard JavaScript Error instances", () => {
        const mockError = new Error("Network Error");

        expect(formatErrorMessage(mockError, fallback)).toBe("Network Error");
    });

    it("returns the fallback message for unknown non-Error values", () => {
        expect(formatErrorMessage(null, fallback)).toBe(fallback);
        expect(formatErrorMessage({ unexpected: true }, fallback)).toBe(fallback);
    });
});