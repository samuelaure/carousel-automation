import { generateCarousel } from "./index.js";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function runTest() {
    const outputDir = path.resolve(__dirname, "../output-carousel");

    // Ensure output directory exists
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    console.log("🚀 Starting 'El Fuego Inextinguible' carousel generation...");

    const payload = {
        meta: {
            aspectRatio: "3:4" as const,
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
            { id: "1", title: "LA FAMILIA: VALOR SUPREMO Y LEGADO", content: "El eje gravitacional que sostiene el orden del mundo.", layoutType: "cover" as const },
            { id: "2", title: "NO SOY UN INDIVIDUO AISLADO", content: "Soy la epopeya de la sangre; el resultado de milenios de resistencia y sacrificio.", layoutType: "content" as const },
            { id: "3", title: "EL FUNDAMENTO CÓSMICO", content: "La familia no es un contrato social, es el único anclaje que impide la disolución del ser en el tiempo.", layoutType: "content" as const },
            { id: "4", title: "UN DEBER SAGRADO", content: "La pertenencia no es una opción; es el pilar absoluto sobre el cual descansa mi dignidad humana.", layoutType: "content" as const },
            { id: "5", title: "LA TRINCHERA FINAL", content: "El hogar es la última fortaleza contra un mundo con tendencia a deshumanizar y convertirme en mercancía.", layoutType: "content" as const },
            { id: "6", title: "LEYES NO ESCRITAS", content: "Por encima de cualquier norma humana, existe el mandato inmutable de proteger y honrar el linaje.", layoutType: "content" as const },
            { id: "7", title: "VICTORIA SOBRE LA MUERTE", content: "A través de los hijos y el legado, el alma trasciende el cuerpo y conquista la eternidad.", layoutType: "content" as const },
            { id: "8", title: "EL SACRIFICIO VISCERAL", content: "No hay acto más noble que aniquilar el propio egoísmo en nombre de aquellos que llevan nuestra sangre.", layoutType: "content" as const },
            { id: "9", title: "LA FAMILIA ES EL ORIGEN Y EL FIN", content: "El valor supremo que otorga significado cósmico a nuestra existencia.", layoutType: "outro" as const },
        ],
    };

    try {
        const imagePaths = await generateCarousel(payload, outputDir);
        console.log("✅ Generation complete!");
        console.log("Generated images in:", outputDir);
    } catch (error) {
        console.error("❌ Generation failed:", error);
        process.exit(1);
    }
}

runTest();
