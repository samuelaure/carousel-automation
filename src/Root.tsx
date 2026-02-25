import React from "react";
import { Composition } from "remotion";
import { CarouselView } from "./templates/CarouselView";
import { CarouselPayload } from "./schemas/payload";
import "./styles/globals.css";

const mockPayload: CarouselPayload = {
    meta: {
        aspectRatio: "3:4",
        brand: {
            colors: {
                primary: "#1d4ed8",
                secondary: "#10b981",
                background: "#0f172a",
                text: "#f8fafc",
                accent: "#f59e0b",
            },
            typography: {
                fontFamily: "Inter",
                weights: [400, 700, 900],
            },
            assets: {
                logoUrl: "https://www.google.com/images/branding/googlelogo/2x/googlelogo_light_color_272x92dp.png",
            },
        },
    },
    slides: [
        {
            id: "slide-1",
            title: "5 WAYS TO SCALE YOUR AGENCY",
            content: "A masterclass in high-fidelity execution.",
            layoutType: "cover",
        },
        {
            id: "slide-2",
            title: "1. Stop using ANY",
            content: "Strict typing is not an option.\nIt is the foundation of scalable architecture.",
            layoutType: "content",
        },
        {
            id: "slide-3",
            title: "2. Automate the boring",
            content: "If you do it twice, script it.\nIf you do it three times, productize it.",
            layoutType: "content",
        },
        {
            id: "slide-4",
            title: "Ready to scale?",
            content: "Click the link in bio to start your journey today.",
            layoutType: "outro",
        },
    ],
};

export const RemotionRoot: React.FC<{ payload?: CarouselPayload }> = ({ payload }) => {
    const currentPayload = payload || mockPayload;
    return (
        <>
            <Composition
                id="Carousel"
                component={CarouselView}
                durationInFrames={currentPayload.slides.length}
                fps={30}
                width={1080}
                height={1440}
                defaultProps={{
                    payload: currentPayload,
                }}
            />
        </>
    );
};
