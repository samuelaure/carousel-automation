import React from "react";
import { AbsoluteFill } from "remotion";
import { SlideContent } from "../schemas/payload";

interface ContentSlideProps {
    slide: SlideContent;
}

export const ContentSlide: React.FC<ContentSlideProps> = ({ slide }) => {
    return (
        <AbsoluteFill className="bg-[var(--color-background)] text-[var(--color-text)] flex flex-col items-start justify-center p-24">
            <h2 className="text-6xl font-bold mb-12 text-[var(--color-primary)] leading-tight">
                {slide.title}
            </h2>
            {slide.content && (
                <div className="text-5xl font-normal leading-relaxed text-left whitespace-pre-wrap flex-1 flex flex-col justify-center">
                    {slide.content}
                </div>
            )}
        </AbsoluteFill>
    );
};
