import { generateCarousel } from "./index.js";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const themes = {
  light: {
    primary: "#222222",
    secondary: "#333333",
    background: "#f8f4e8",
    text: "#333333",
    accent: "#222222",
  },
  dark: {
    primary: "#cbc7bc",
    secondary: "#c3c0b9",
    background: "#313131",
    text: "#c3c0b9",
    accent: "#cbc7bc",
  },
};

async function run() {
  const args = process.argv.slice(2);
  const themeName = (args[0] || "light").toLowerCase() as keyof typeof themes;

  if (!themes[themeName]) {
    console.error(`❌ Invalid theme: ${themeName}. Use 'light' or 'dark'.`);
    process.exit(1);
  }

  const outputDir = path.resolve(__dirname, `../output-carousel-${themeName}`);
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log(`🚀 Generating ${themeName.toUpperCase()} mode carousel...`);

  const payload = {
    meta: {
      aspectRatio: "3:4" as const,
      brand: {
        colors: themes[themeName],
        typography: {
          fontFamily: "Oswald",
          weights: [700],
          secondaryFontFamily: "Inter",
          secondaryWeights: [500],
        },
        assets: {},
      },
    },
    slides: [
      {
        id: "1",
        title: "¿Qué hábito tienes y que tus hijos van a copiar aunque no quieras?",
        content: "Monólogo",
        layoutType: "cover" as const,
      },
    ],
  };

  try {
    await generateCarousel(payload, outputDir);
    console.log(
      `✅ ${themeName.toUpperCase()} carousel generated in: ${outputDir}`,
    );
  } catch (error) {
    console.error("❌ Generation failed:", error);
    process.exit(1);
  }
}

run();
