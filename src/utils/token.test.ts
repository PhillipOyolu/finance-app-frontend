import { describe, it, expect } from "vitest";
import { isTokenValid } from "./token";

const createMockJwt = (payload: Record<string, unknown>): string => {
  const encode = (obj: Record<string, unknown>) =>
    btoa(JSON.stringify(obj))
      .replace(/\+/g, "-")
      .replace(/\//g, "_")
      .replace(/=+$/, "");

  const header = encode({ alg: "HS256", typ: "JWT" });
  const body = encode(payload);
  return `${header}.${body}.fake-signature`;
};

describe("isTokenValid", () => {
  it("returns true for a valid token expiring in the future", () => {
    const futureExp = Math.floor(Date.now() / 1000) + 3600; // +1 hour
    const token = createMockJwt({ sub: "user_123", exp: futureExp });

    expect(isTokenValid(token)).toBe(true);
  });

  it("returns false for a token whose exp timestamp is in the past", () => {
    const pastExp = Math.floor(Date.now() / 1000) - 60; // 1 minute ago
    const token = createMockJwt({ sub: "user_123", exp: pastExp });

    expect(isTokenValid(token)).toBe(false);
  });

  it("returns false for malformed or empty token strings", () => {
    expect(isTokenValid("not-a-valid-jwt")).toBe(false);
    expect(isTokenValid("header.!!!invalid-base64!!!.sig")).toBe(false);
    expect(isTokenValid("")).toBe(false);
  });

  it("returns false when the token payload is missing an exp claim", () => {
    const tokenWithoutExp = createMockJwt({ sub: "user_123" });

    expect(isTokenValid(tokenWithoutExp)).toBe(false);
  });
});