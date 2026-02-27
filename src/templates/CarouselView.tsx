import React from "react";
import { AbsoluteFill, useCurrentFrame } from "remotion";
import { CarouselPayload } from "../schemas/payload";
import { UnifiedSlide } from "./Slides";
import "../styles/globals.css";

export const CarouselView: React.FC<{ payload: CarouselPayload }> = ({
  payload,
}) => {
  const frame = useCurrentFrame();

  if (!payload?.slides) return null;

  const slideIndex = Math.min(frame, payload.slides.length - 1);
  const currentSlide = payload.slides[slideIndex];

  if (!currentSlide) return null;

  return (
    <AbsoluteFill
      style={{ backgroundColor: payload.meta.brand.colors.background }}
    >
      <UnifiedSlide slide={currentSlide} theme={payload.meta.brand} />
    </AbsoluteFill>
  );
};
