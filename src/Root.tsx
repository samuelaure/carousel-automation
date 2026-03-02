import React from "react";
import { Composition, getInputProps } from "remotion";
import { CarouselView } from "./templates/CarouselView";
import { CarouselPayload } from "./schemas/payload";
import "./styles/globals.css";

const baseSlides = [
  {
    id: "0",
    title: "¿Conoces tus valores personales?",
    layoutType: "cover" as const,
  },
  {
    id: "1",
    content: "La vida de muchas maneras no tiene sentido, pero...",
  },
  {
    id: "2",
    title: "¿Qué sentido le das tú a la vida?",
  },
  {
    id: "3",
    title: "¿Por qué decides lo que decides?\n\n¿Por qué vives como vives?\n\n¿Para qué te levantas cada día?",
  },
  {
    id: "4",
    content: "No todo tiene que tener sentido, pero nuestra naturaleza como humanos no nos permite vivir por inercia...",
  },
  {
    id: "5",
    title: "Somos inteligentes, capaces y con un poder creador impresionante",
    content: "Si no lo usamos creativamente, se vuelve destructivo",
  },
  {
    id: "6",
    title: "Entonces...",
    content: "¿Qué define nuestras acciones?\n¿Qué canaliza nuestra creatividad?",
  },
  {
    id: "7",
    title: "¿Sobrevivir cada día?",
    content: "Sí, pero seguimos siendo más que eso...",
  },
  {
    id: "8",
    title: "¿Qué te hace sentir digno? ¿Virtuoso?\n\n¿Qué te hace decir...?",
    content: "Estoy de verdad viviendo mi vida",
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
