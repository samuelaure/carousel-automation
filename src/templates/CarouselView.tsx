import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CarouselPayload } from "../schemas/payload";
import { UnifiedSlide } from "./Slides";
import "../styles/globals.css";

export const CarouselView: React.FC<{ payload: CarouselPayload }> = ({ payload }) => {
    const frame = useCurrentFrame();

    if (!payload?.slides) return null;

    const slideIndex = Math.min(frame, payload.slides.length - 1);
    const currentSlide = payload.slides[slideIndex];

    if (!currentSlide) return null;

    return (
        <AbsoluteFill style={{ backgroundColor: '#f8f4e8' }}>
            <UnifiedSlide slide={currentSlide} />
        </AbsoluteFill>
    );
};
