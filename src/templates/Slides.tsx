import React from "react";
import { AbsoluteFill } from "remotion";
import { SlideContent, BrandTheme } from "../schemas/payload";

interface UnifiedSlideProps {
  slide: SlideContent;
  theme: BrandTheme;
}

export const UnifiedSlide: React.FC<UnifiedSlideProps> = ({ slide, theme }) => {
  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.background,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "120px",
      }}
    >
      <div style={{ width: "100%", maxWidth: "840px", textAlign: "left" }}>
        <h1
          style={{
            fontFamily: "'Oswald', sans-serif",
            fontWeight: 700,
            fontSize: "80px",
            lineHeight: "1.1",
            textTransform: "uppercase",
            color: theme.colors.primary,
            margin: "0 0 60px 0",
            padding: 0,
          }}
        >
          {slide.title}
        </h1>

        <p
          style={{
            fontFamily: "'Inter', sans-serif",
            fontWeight: 500,
            fontSize: "44px",
            lineHeight: "1.6",
            color: theme.colors.text,
            margin: 0,
            padding: 0,
          }}
        >
          {slide.content}
        </p>
      </div>
    </AbsoluteFill>
  );
};

export const CoverSlide = UnifiedSlide;
export const ContentSlide = UnifiedSlide;
export const OutroSlide = UnifiedSlide;
