import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CarouselPayload } from "../schemas/payload";
import { ThemeProvider } from "./ThemeProvider";
import { FontLoader } from "../utils/FontLoader";
import { CoverSlide } from "./CoverSlide";
import { ContentSlide } from "./ContentSlide";
import { OutroSlide } from "./OutroSlide";

export const CarouselView: React.FC<{ payload: CarouselPayload }> = ({ payload }) => {
    const frame = useCurrentFrame();

    if (!payload?.slides) {
        return null;
    }

    const slideIndex = Math.min(frame, payload.slides.length - 1);
    const currentSlide = payload.slides[slideIndex];

    if (!currentSlide) {
        return null;
    }

    const renderSlide = () => {
        switch (currentSlide.layoutType) {
            case "cover":
                return <CoverSlide slide={currentSlide} />;
            case "outro":
                return <OutroSlide slide={currentSlide} />;
            case "content":
            default:
                return <ContentSlide slide={currentSlide} />;
        }
    };

    return (
        <ThemeProvider theme={payload.meta.brand}>
            <FontLoader>
                <AbsoluteFill>
                    {renderSlide()}
                </AbsoluteFill>
            </FontLoader>
        </ThemeProvider>
    );
};
