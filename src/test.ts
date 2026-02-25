import { generateCarousel } from "./index.js";
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function runTest() {
    const outputDir = path.resolve(__dirname, "../output-test");

    // Ensure output directory exists
    if (!fs.existsSync(outputDir)) {
        fs.mkdirSync(outputDir, { recursive: true });
    }

    console.log("🚀 Starting carousel generation test...");

    const payload = {
        meta: {
            aspectRatio: "3:4" as const,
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
                    weights: [400, 700],
                },
                assets: {
                    logoUrl: "https://www.google.com/images/branding/googlelogo/2x/googlelogo_light_color_272x92dp.png",
                },
            },
        },
        slides: [
            {
                id: "1",
                title: "HEADLESS API: SUCCESS",
                content: "Predicted naming: frame-0.jpeg",
                layoutType: "cover" as const,
            },
            {
                id: "2",
                title: "AUTOMATION VERIFIED",
                content: "Predicted naming: frame-1.jpeg",
                layoutType: "content" as const,
            },
        ],
    };

    try {
        const imagePaths = await generateCarousel(payload, outputDir);
        console.log("✅ Generation complete!");
        console.log("Generated images:", imagePaths);

        imagePaths.forEach((p, i) => {
            if (fs.existsSync(p)) {
                console.log(`- Image ${i + 1} exists at: ${p}`);
            } else {
                console.error(`- Error: Image ${i + 1} NOT found at: ${p}`);
                process.exit(1);
            }
        });
    } catch (error) {
        console.error("❌ Generation failed:", error);
        process.exit(1);
    }
}

runTest();
