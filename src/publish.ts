import axios from "axios";
import { S3Client, PutObjectCommand } from "@aws-sdk/client-s3";
import fs from "fs";
import path from "path";
import dotenv from "dotenv";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Load local env
dotenv.config();

const config = {
    R2_ACCESS_KEY_ID: process.env.R2_ACCESS_KEY_ID!,
    R2_SECRET_ACCESS_KEY: process.env.R2_SECRET_ACCESS_KEY!,
    R2_ENDPOINT: process.env.R2_ENDPOINT!,
    R2_BUCKET_NAME: process.env.R2_BUCKET_NAME!,
    R2_PUBLIC_URL: process.env.R2_PUBLIC_URL!,
    IG_TOKEN: process.env.IG_TOKEN!,
    IG_USER_ID: process.env.IG_USER_ID!,
};

const s3Client = new S3Client({
    region: "auto",
    endpoint: config.R2_ENDPOINT,
    credentials: {
        accessKeyId: config.R2_ACCESS_KEY_ID,
        secretAccessKey: config.R2_SECRET_ACCESS_KEY,
    },
});

async function uploadToR2(filePath: string): Promise<string> {
    const fileName = `carousel/${Date.now()}-${path.basename(filePath)}`;
    const fileContent = fs.readFileSync(filePath);

    await s3Client.send(new PutObjectCommand({
        Bucket: config.R2_BUCKET_NAME,
        Key: fileName,
        Body: fileContent,
        ContentType: "image/jpeg",
    }));

    const baseUrl = config.R2_PUBLIC_URL.endsWith("/") ? config.R2_PUBLIC_URL : `${config.R2_PUBLIC_URL}/`;
    return `${baseUrl}${fileName}`;
}

async function waitForProcessing(containerId: string) {
    let status = "";
    while (status !== "FINISHED") {
        const res = await axios.get(`https://graph.facebook.com/v21.0/${containerId}`, {
            params: {
                fields: "status_code",
                access_token: config.IG_TOKEN,
            }
        });
        status = res.data.status_code;
        if (status === "ERROR") throw new Error(`Processing failed for ${containerId}`);
        if (status !== "FINISHED") {
            console.log(`Still processing ${containerId}...`);
            await new Promise(r => setTimeout(r, 3000));
        }
    }
}

async function publish() {
    const outputDir = path.resolve(__dirname, "../output-carousel");
    const frames = fs.readdirSync(outputDir)
        .filter(f => f.endsWith(".jpeg"))
        .sort((a, b) => {
            const numA = parseInt(a.match(/\d+/)![0]);
            const numB = parseInt(b.match(/\d+/)![0]);
            return numA - numB;
        });

    console.log(`🚀 Found ${frames.length} frames to upload.`);

    const imageUrls: string[] = [];
    for (const frame of frames) {
        const url = await uploadToR2(path.join(outputDir, frame));
        console.log(`✅ Uploaded ${frame} to ${url}`);
        imageUrls.push(url);
    }

    console.log("🛠️ Creating individual item containers...");
    const containerIds: string[] = [];
    for (const url of imageUrls) {
        const res = await axios.post(`https://graph.facebook.com/v21.0/${config.IG_USER_ID}/media`, null, {
            params: {
                image_url: url,
                is_carousel_item: true,
                access_token: config.IG_TOKEN,
            }
        });
        containerIds.push(res.data.id);
        console.log(`📦 Created container ${res.data.id} for ${url}`);
    }

    console.log("⏳ Waiting for all items to process...");
    await Promise.all(containerIds.map(id => waitForProcessing(id)));

    console.log("🎪 Creating carousel container...");
    const carouselRes = await axios.post(`https://graph.facebook.com/v21.0/${config.IG_USER_ID}/media`, null, {
        params: {
            media_type: "CAROUSEL",
            children: containerIds.join(","),
            caption: "El Fuego Inextinguible\nLa familia no es una opción. Es el fuego que nunca se apaga. 🔥\n\n#ElFuegoInextinguible #FamiliaPrimero #LegadoEterno #SangreYFuego #Trascendencia",
            access_token: config.IG_TOKEN,
        }
    });

    const carouselId = carouselRes.data.id;
    console.log(`📦 Created carousel container ${carouselId}. Waiting for final processing...`);
    await waitForProcessing(carouselId);

    console.log("🚀 Publishing carousel...");
    const publishRes = await axios.post(`https://graph.facebook.com/v21.0/${config.IG_USER_ID}/media_publish`, null, {
        params: {
            creation_id: carouselId,
            access_token: config.IG_TOKEN,
        }
    });

    console.log("✨ SUCCESS! Carousel published.");
    console.log(`🔗 Media ID: ${publishRes.data.id}`);
}

publish().catch(e => {
    console.error("❌ FAILED:", e.response?.data || e.message);
    process.exit(1);
});
