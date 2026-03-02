import { z } from "zod";

export const AspectRatioSchema = z.enum(["3:4", "1:1", "4:5", "16:9"]).default("3:4");
export type AspectRatio = z.infer<typeof AspectRatioSchema>;

export const BrandThemeSchema = z.object({
    colors: z.object({
        primary: z.string(),
        secondary: z.string(),
        background: z.string(),
        text: z.string(),
        accent: z.string(),
    }),
    typography: z.object({
        fontFamily: z.string(), // Primay font (Headings)
        weights: z.array(z.number()),
        secondaryFontFamily: z.string().optional(), // Second font (Body) 
        secondaryWeights: z.array(z.number()).optional(),
    }),
    assets: z.object({
        logoUrl: z.string().optional(),
    }),
});
export type BrandTheme = z.infer<typeof BrandThemeSchema>;

export const SlideContentSchema = z.object({
    id: z.string(),
    title: z.string().optional(),
    content: z.string().optional(),
    imageUrl: z.string().optional(),
    layoutType: z.enum(["cover", "content", "outro"]).optional(),
});
export type SlideContent = z.infer<typeof SlideContentSchema>;

export const CarouselPayloadSchema = z.object({
    meta: z.object({
        aspectRatio: AspectRatioSchema,
        brand: BrandThemeSchema,
    }),
    slides: z.array(SlideContentSchema),
});
export type CarouselPayload = z.infer<typeof CarouselPayloadSchema>;
