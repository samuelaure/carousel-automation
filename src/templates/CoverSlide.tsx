import React from "react";
import { AbsoluteFill } from "remotion";
import { SlideContent } from "../schemas/payload";

interface CoverSlideProps {
    slide: SlideContent;
}

export const CoverSlide: React.FC<CoverSlideProps> = ({ slide }) => {
    return (
        <AbsoluteFill className="bg-[var(--color-primary)] text-[var(--color-background)] flex flex-col items-center justify-center p-20 text-center">
            <h1 className="text-8xl font-black mb-8 leading-tight tracking-tight uppercase">
                {slide.title}
            </h1>
            {slide.content && (
                <p className="text-4xl font-medium mt-6 opacity-90 max-w-4xl leading-snug">
                    {slide.content}
                </p>
            )}
        </AbsoluteFill>
    );
};
