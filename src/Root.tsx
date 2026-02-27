import React from "react";
import { Composition, getInputProps } from "remotion";
import { CarouselView } from "./templates/CarouselView";
import { CarouselPayload } from "./schemas/payload";
import "./styles/globals.css";

const baseSlides = [
  {
    id: "slide-1",
    title: "LA FAMILIA: VALOR SUPREMO Y LEGADO",
    content: "El eje gravitacional que sostiene el orden del mundo.",
    layoutType: "cover" as const,
  },
  {
    id: "slide-2",
    title: "NO SOY UN INDIVIDUO AISLADO",
    content:
      "Soy la epopeya de la sangre; el resultado de milenios de resistencia y sacrificio.",
    layoutType: "content" as const,
  },
  {
    id: "slide-9",
    title: "LA FAMILIA ES EL ORIGEN Y EL FIN",
    content:
      "El valor supremo que otorga significado cósmico a nuestra existencia.",
    layoutType: "outro" as const,
  },
];

const mockPayloadLight: CarouselPayload = {
  meta: {
    aspectRatio: "3:4",
    brand: {
      colors: {
        primary: "#222222",
        secondary: "#333333",
        background: "#f8f4e8",
        text: "#333333",
        accent: "#222222",
      },
      typography: {
        fontFamily: "Oswald",
        weights: [700],
        secondaryFontFamily: "Inter",
        secondaryWeights: [500],
      },
      assets: {},
    },
  },
  slides: baseSlides,
};

const mockPayloadDark: CarouselPayload = {
  meta: {
    aspectRatio: "3:4",
    brand: {
      colors: {
        primary: "#cbc7bc",
        secondary: "#c3c0b9",
        background: "#313131",
        text: "#c3c0b9",
        accent: "#cbc7bc",
      },
      typography: {
        fontFamily: "Oswald",
        weights: [700],
        secondaryFontFamily: "Inter",
        secondaryWeights: [500],
      },
      assets: {},
    },
  },
  slides: baseSlides,
};

export const RemotionRoot: React.FC = () => {
  const inputProps = getInputProps() as any;
  const payload = inputProps?.payload;

  return (
    <>
      <Composition
        id="Carousel"
        component={CarouselView}
        durationInFrames={
          payload?.slides?.length || mockPayloadLight.slides.length
        }
        fps={30}
        width={1080}
        height={1440}
        defaultProps={{
          payload: payload || mockPayloadLight,
        }}
      />
      <Composition
        id="CarouselDark"
        component={CarouselView}
        durationInFrames={
          payload?.slides?.length || mockPayloadDark.slides.length
        }
        fps={30}
        width={1080}
        height={1440}
        defaultProps={{
          payload: payload || mockPayloadDark,
        }}
      />
    </>
  );
};
