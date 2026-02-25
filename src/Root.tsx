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
                primary: "#222222",
                secondary: "#333333",
                background: "#f8f4e8",
                text: "#333333",
                accent: "#222222",
            },
            typography: {
                fontFamily: "Oswald",
                weights: [500, 700],
                secondaryFontFamily: "Inter",
                secondaryWeights: [500],
            },
            assets: {},
        },
    },
    slides: [
        {
            id: "slide-1",
            title: "LA FAMILIA: VALOR SUPREMO Y LEGADO",
            content: "El eje gravitacional que sostiene el orden del mundo.",
            layoutType: "cover",
        },
        {
            id: "slide-2",
            title: "NO SOY UN INDIVIDUO AISLADO",
            content: "Soy la epopeya de la sangre; el resultado de milenios de resistencia y sacrificio.",
            layoutType: "content",
        },
        {
            id: "slide-3",
            title: "EL FUNDAMENTO CÓSMICO",
            content: "La familia no es un contrato social, es el único anclaje que impide la disolución del ser en el tiempo.",
            layoutType: "content",
        },
        {
            id: "slide-4",
            title: "UN DEBER SAGRADO",
            content: "La pertenencia no es una opción; es el pilar absoluto sobre el cual descansa mi dignidad humana.",
            layoutType: "content",
        },
        {
            id: "slide-5",
            title: "LA TRINCHERA FINAL",
            content: "El hogar es la última fortaleza contra un mundo con tendencia a deshumanizar y convertirme en mercancía.",
            layoutType: "content",
        },
        {
            id: "slide-6",
            title: "LEYES NO ESCRITAS",
            content: "Por encima de cualquier norma humana, existe el mandato inmutable de proteger y honrar el linaje.",
            layoutType: "content",
        },
        {
            id: "slide-7",
            title: "VICTORIA SOBRE LA MUERTE",
            content: "A través de los hijos y el legado, el alma trasciende el cuerpo y conquista la eternidad.",
            layoutType: "content",
        },
        {
            id: "slide-8",
            title: "EL SACRIFICIO VISCERAL",
            content: "No hay acto más noble que aniquilar el propio egoísmo en nombre de aquellos que llevan nuestra sangre.",
            layoutType: "content",
        },
        {
            id: "slide-9",
            title: "LA FAMILIA ES EL ORIGEN Y EL FIN",
            content: "El valor supremo que otorga significado cósmico a nuestra existencia.",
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
