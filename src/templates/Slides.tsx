import React from "react";
import { AbsoluteFill } from "remotion";
import { SlideContent, BrandTheme } from "../schemas/payload";

interface UnifiedSlideProps {
  slide: SlideContent;
  theme: BrandTheme;
}

export const UnifiedSlide: React.FC<UnifiedSlideProps> = ({ slide, theme }) => {
  const hasTitle = !!slide.title?.trim();
  const hasContent = !!slide.content?.trim();

  const titleStyles: React.CSSProperties = {
    fontFamily: `'${theme.typography.fontFamily}', sans-serif`,
    fontWeight: theme.typography.weights[0] || 700,
    fontSize: !hasContent ? "96px" : "80px", // Larger if title only
    lineHeight: "1.1",
    textTransform: "uppercase",
    color: theme.colors.primary,
    margin: hasContent ? "0 0 60px 0" : "0",
    padding: 0,
    textAlign: !hasContent ? "center" : "left",
    whiteSpace: "pre-line",
  };

  const contentStyles: React.CSSProperties = {
    fontFamily: `'${theme.typography.secondaryFontFamily || "Inter"}', sans-serif`,
    fontWeight: theme.typography.secondaryWeights?.[0] || 500,
    fontSize: !hasTitle ? "64px" : "44px", // Larger if content only
    lineHeight: "1.6",
    color: theme.colors.text,
    margin: 0,
    padding: 0,
    textAlign: !hasTitle ? "center" : "left",
    whiteSpace: "pre-line",
  };

  return (
    <AbsoluteFill
      style={{
        backgroundColor: theme.colors.background,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        padding: "140px",
      }}
    >
      <div
        style={{
          width: "100%",
          maxWidth: "880px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          flex: 1,
        }}
      >
        {hasTitle && <h1 style={titleStyles}>{slide.title}</h1>}
        {hasContent && <p style={contentStyles}>{slide.content}</p>}
      </div>
    </AbsoluteFill>
  );
};

export const CoverSlide = UnifiedSlide;
export const ContentSlide = UnifiedSlide;
export const OutroSlide = UnifiedSlide;
