import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import type { AuthContextType, User } from "../types/auth";
import {
    getStoredToken,
    setStoredToken,
    clearStoredToken,
    isTokenValid,
    extractUserFromToken,
} from "../utils/token";
import { registerUnauthorizedHandler } from "../services/api";

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [token, setToken] = useState<string | null>(null);
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState<boolean>(true);

    const logout = useCallback(() => {
        clearStoredToken();
        setToken(null);
        setUser(null);
    }, []);

    // Sync token state on initial application load
    useEffect(() => {
        const initialToken = getStoredToken();
        if (initialToken && isTokenValid(initialToken)) {
            setToken(initialToken);
            setUser(extractUserFromToken(initialToken));
        } else {
            clearStoredToken();
        }
        setIsLoading(false);

        // Register callback so Axios 401 responses trigger React logout
        registerUnauthorizedHandler(() => {
            logout();
        });

        return () => {
            registerUnauthorizedHandler(null);
        };
    }, [logout]);

    const login = (newToken: string) => {
        if (isTokenValid(newToken)) {
            setStoredToken(newToken);
            setToken(newToken);
            setUser(extractUserFromToken(newToken));
        } else {
            console.error("Attempted to login with an invalid or expired token");
        }
    };

    const isAuthenticated = !!token && isTokenValid(token);

    return (
        <AuthContext.Provider
            value={{
                token,
                user,
                isAuthenticated,
                isLoading,
                login,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = (): AuthContextType => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};