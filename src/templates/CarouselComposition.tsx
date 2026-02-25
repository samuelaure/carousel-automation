import React from "react";
import { Composition } from "remotion";
import { CoverSlide } from "./CoverSlide";
import "../styles/globals.css";

// This will eventually take from the JSON payload.
export const CarouselComposition: React.FC = () => {
    return (
        <Composition
            id="Carousel"
            component={CoverSlide}
            durationInFrames={30}
            fps={30}
            width={1080}
            height={1440}
        />
    );
};
