import React, { createContext, useContext, ReactNode } from "react";
import { BrandTheme } from "../schemas/payload";

const ThemeContext = createContext<BrandTheme | null>(null);

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (!context) {
        throw new Error("useTheme must be used within a ThemeProvider");
    }
    return context;
};

interface ThemeProviderProps {
    theme: BrandTheme;
    children: ReactNode;
}

export const ThemeProvider: React.FC<ThemeProviderProps> = ({ theme, children }) => {
    const style = {
        "--color-primary": theme.colors.primary,
        "--color-secondary": theme.colors.secondary,
        "--color-background": theme.colors.background,
        "--color-text": theme.colors.text,
        "--color-accent": theme.colors.accent,
        "--font-family": `"${theme.typography.fontFamily}", sans-serif`,
        fontFamily: "var(--font-family)",
    } as React.CSSProperties;

    return (
        <ThemeContext.Provider value={theme}>
            <div style={style} className="w-full h-full bg-[var(--color-background)] text-[var(--color-text)] flex flex-col items-center justify-center p-16">
                {children}
            </div>
        </ThemeContext.Provider>
    );
};
