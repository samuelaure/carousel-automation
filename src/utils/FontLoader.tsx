import React, { useEffect, useState } from "react";
import { delayRender, continueRender, cancelRender } from "remotion";
import { useTheme } from "../templates/ThemeProvider";

export const FontLoader: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const { typography } = useTheme();
    const [fontLoaded, setFontLoaded] = useState(false);
    const [handle] = useState(() => delayRender("Loading fonts"));

    useEffect(() => {
        const loadFonts = async () => {
            try {
                const fontsToLoad = [
                    { family: typography.fontFamily, weights: typography.weights },
                    ...(typography.secondaryFontFamily
                        ? [{ family: typography.secondaryFontFamily, weights: typography.secondaryWeights || [400] }]
                        : [])
                ];

                await Promise.all(fontsToLoad.map(async (font) => {
                    try {
                        const fontModule = await import(`@remotion/google-fonts/${font.family.replace(/ /g, "")}`);
                        if (fontModule && fontModule.loadFont) {
                            fontModule.loadFont();
                        }
                    } catch (err) {
                        console.warn(`Font ${font.family} not found in @remotion/google-fonts. Injecting via CSS.`);
                        const fontName = font.family.replace(/ /g, "+");
                        const weights = font.weights.join(";");
                        const url = `https://fonts.googleapis.com/css2?family=${fontName}:wght@${weights}&display=swap`;

                        const link = document.createElement("link");
                        link.href = url;
                        link.rel = "stylesheet";
                        document.head.appendChild(link);
                    }
                }));

                await document.fonts.ready;
                setFontLoaded(true);
                continueRender(handle);
            } catch (err) {
                cancelRender(err as Error);
            }
        };

        loadFonts();
    }, [handle, typography]);

    if (!fontLoaded) {
        return null;
    }

    return <>{children}</>;
};
