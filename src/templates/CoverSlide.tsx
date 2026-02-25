import React from "react";
import { AbsoluteFill } from "remotion";

export const CoverSlide: React.FC = () => {
    return (
        <AbsoluteFill className="bg-blue-500 flex items-center justify-center">
            <h1 className="text-white text-9xl font-bold font-sans">Title slide</h1>
        </AbsoluteFill>
    );
};
