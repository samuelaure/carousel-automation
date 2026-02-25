import { bundle } from "@remotion/bundler";
import { getCompositions, renderFrames } from "@remotion/renderer";
import path from "path";
import fs from "fs";
import { CarouselPayload, CarouselPayloadSchema } from "../schemas/payload.js";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

/**
 * Generates a sequence of images from a carousel payload.
 * 
 * @param payload - The validated CarouselPayload object
 * @param outputDirectory - Absolute path where images will be saved
 * @returns Promise resolving to an array of absolute paths to generated images
 */
export async function generateCarousel(
    payload: CarouselPayload,
    outputDirectory: string
): Promise<string[]> {
    // 1. Validate Payload
    const validatedPayload = CarouselPayloadSchema.parse(payload);

    // 2. Identify Entry Point
    // We point to the Remotion root which registers our composition
    const entryPoint = path.resolve(__dirname, "../studio.tsx");

    // 3. Bundle the project
    const bundleLocation = await bundle({
        entryPoint,
        // Ensure we don't have multiple versions of React competing
        webpackOverride: (config) => config,
    });

    // 4. Get the Composition
    const compositions = await getCompositions(bundleLocation, {
        inputProps: { payload: validatedPayload },
    });

    const composition = compositions.find((c) => c.id === "Carousel");
    if (!composition) {
        throw new Error("Could not find composition with ID 'Carousel'");
    }

    // 5. Render Frames
    // We render 1 frame per slide. Each frame becomes a JPEG/PNG.
    await renderFrames({
        composition,
        outputDir: outputDirectory,
        serveUrl: bundleLocation,
        inputProps: { payload: validatedPayload },
        imageFormat: "jpeg",
        onStart: () => console.log("Rendering started..."),
        onFrameUpdate: (f) => console.log(`Rendered frame ${f}`),
    });

    // 6. Return paths and normalize naming
    // Remotion may use different prefixes; we normalize to frame-{index}.jpeg
    const finalPaths: string[] = [];
    for (let i = 0; i < validatedPayload.slides.length; i++) {
        const expectedRemotionName = `element-${i}.jpeg`;
        const targetName = `frame-${i}.jpeg`;
        const oldPath = path.join(outputDirectory, expectedRemotionName);
        const newPath = path.join(outputDirectory, targetName);

        if (fs.existsSync(oldPath)) {
            fs.renameSync(oldPath, newPath);
        }
        finalPaths.push(newPath);
    }

    return finalPaths;
}
