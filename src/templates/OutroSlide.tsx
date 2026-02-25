import React from "react";
import { AbsoluteFill, Img } from "remotion";
import { SlideContent } from "../schemas/payload";
import { useTheme } from "./ThemeProvider";

interface OutroSlideProps {
    slide: SlideContent;
}

export const OutroSlide: React.FC<OutroSlideProps> = ({ slide }) => {
    const theme = useTheme();

    return (
        <AbsoluteFill className="bg-[var(--color-secondary)] text-[var(--color-background)] flex flex-col items-center justify-center p-20 text-center">
            {theme.assets.logoUrl && (
                <Img src={theme.assets.logoUrl} className="w-48 h-48 object-contain mb-12" alt="Logo" />
            )}
            <h1 className="text-8xl font-bold mb-8 leading-tight">
                {slide.title}
            </h1>
            {slide.content && (
                <p className="text-5xl font-medium mt-8 max-w-3xl leading-snug">
                    {slide.content}
                </p>
            )}
        </AbsoluteFill>
    );
};
