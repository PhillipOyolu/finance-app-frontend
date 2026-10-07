import type { User } from "../types/auth";

interface JwtPayload {
  sub: string; // User email or ID
  id?: number;
  exp: number; // Expiration epoch seconds
}

export const getStoredToken = (): string | null => {
  return localStorage.getItem("token");
};

export const setStoredToken = (token: string): void => {
  localStorage.setItem("token", token);
};

export const clearStoredToken = (): void => {
  localStorage.removeItem("token");
};

export const parseJwt = (token: string): JwtPayload | null => {
  try {
    const base64Url = token.split(".")[1];
    if (!base64Url) return null;
    const base64 = base64Url.replace(/-/g, "+").replace(/_/g, "/");
    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split("")
        .map((c) => "%" + ("00" + c.charCodeAt(0).toString(16)).slice(-2))
        .join("")
    );
    return JSON.parse(jsonPayload);
  } catch {
    return null;
  }
};

export const isTokenValid = (token: string | null): boolean => {
  if (!token) return false;
  const decoded = parseJwt(token);
  if (!decoded || !decoded.exp) return false;
  // Expired if current time (in seconds) >= token exp
  return Date.now() / 1000 < decoded.exp;
};

export const extractUserFromToken = (token: string): User | null => {
  const decoded = parseJwt(token);
  if (!decoded) return null;
  return {
    id: decoded.id ?? 1,
    email: decoded.sub,
  };
};