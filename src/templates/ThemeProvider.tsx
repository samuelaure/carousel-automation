import React, { createContext, useContext, ReactNode } from "react";
import { AbsoluteFill } from "remotion";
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
        "--font-family-secondary": theme.typography.secondaryFontFamily ? `"${theme.typography.secondaryFontFamily}", sans-serif` : `"${theme.typography.fontFamily}", sans-serif`,
        fontFamily: "var(--font-family)",
    } as React.CSSProperties;

    return (
        <ThemeContext.Provider value={theme}>
            <AbsoluteFill
                style={{
                    ...style,
                    backgroundColor: theme.colors.background,
                    color: theme.colors.text
                }}
                className="flex flex-col items-center justify-center overflow-hidden"
            >
                {children}
            </AbsoluteFill>
        </ThemeContext.Provider>
    );
};
