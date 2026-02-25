import React, { useEffect, useState } from "react";
import { delayRender, continueRender, cancelRender } from "remotion";
import { useTheme } from "../templates/ThemeProvider";

export const FontLoader: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { typography } = useTheme();
    const [fontLoaded, setFontLoaded] = useState(false);
    const [handle] = useState(() => delayRender("Loading font"));

    useEffect(() => {
        const loadDynamicFont = async () => {
            try {
                // Try dynamic import from @remotion/google-fonts
                const fontModule = await import(`@remotion/google-fonts/${typography.fontFamily.replace(/ /g, "")}`);

                if (fontModule && fontModule.loadFont) {
                    fontModule.loadFont();
                    // Wait a tick for fonts to be registered
                    await document.fonts.ready;
                }
                setFontLoaded(true);
                continueRender(handle);
            } catch (err) {
                console.warn(`Font ${typography.fontFamily} not found in @remotion/google-fonts. Falling back to CSS injection.`);
                // Fallback to standard CSS link injection if package doesn't have it
                try {
                    const fontName = typography.fontFamily.replace(/ /g, "+");
                    const weights = typography.weights.join(";");
                    const url = `https://fonts.googleapis.com/css2?family=${fontName}:wght@${weights}&display=swap`;

                    const link = document.createElement("link");
                    link.href = url;
                    link.rel = "stylesheet";
                    document.head.appendChild(link);

                    await document.fonts.ready;
                    setFontLoaded(true);
                    continueRender(handle);
                } catch (fallbackErr) {
                    cancelRender(fallbackErr as Error);
                }
            }
        };

        loadDynamicFont();
    }, [handle, typography]);

    if (!fontLoaded) {
        return null;
    }

    return <>{children}</>;
};
