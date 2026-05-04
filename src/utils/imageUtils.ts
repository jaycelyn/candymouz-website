/**
 * Image utility functions for handling image loading, fallbacks, and optimization
 */

// Default placeholder image (1x1 transparent pixel)
export const PLACEHOLDER_IMAGE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23F2EADF' width='400' height='400'/%3E%3C/svg%3E";

// Fallback image for broken images
export const FALLBACK_IMAGE = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Crect fill='%23F2EADF' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' font-family='Outfit' font-size='16' fill='%238B5E3C'%3EImage not available%3C/text%3E%3C/svg%3E";

// Avatar fallback
export const AVATAR_FALLBACK = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Ccircle cx='50' cy='50' r='50' fill='%23C47C5D'/%3E%3Cpath d='M50 20c8.28 0 15 6.72 15 15s-6.72 15-15 15-15-6.72-15-15 6.72-15 15-15zm0 40c16.57 0 30 8.05 30 18v12H20v-12c0-9.95 13.43-18 30-18z' fill='white'/%3E%3C/svg%3E";

/**
 * Validate if a URL is a valid image URL
 */
export const isValidImageUrl = (url: string | undefined): boolean => {
    if (!url) return false;
    try {
        new URL(url);
        return true;
    } catch {
        return false;
    }
};

/**
 * Get optimized Unsplash image URL with specified dimensions
 */
export const getOptimizedUnsplashUrl = (
    url: string,
    width?: number,
    height?: number,
    quality: number = 80
): string => {
    if (!url.includes("unsplash.com")) return url;

    const params = new URLSearchParams();
    params.set("auto", "format");
    params.set("fit", "crop");
    params.set("q", quality.toString());

    if (width) params.set("w", width.toString());
    if (height) params.set("h", height.toString());

    // Check if URL already has params
    const separator = url.includes("?") ? "&" : "?";
    return `${url}${separator}${params.toString()}`;
};

/**
 * Get proper object-fit class based on image type
 */
export const getObjectFitClass = (
    type: "cover" | "contain" | "fill" = "cover"
): string => {
    const classMap = {
        cover: "object-cover",
        contain: "object-contain",
        fill: "object-fill",
    };
    return classMap[type];
};

/**
 * Get proper aspect ratio class
 */
export const getAspectRatioClass = (
    ratio: "square" | "video" | "auto" = "auto"
): string => {
    const classMap = {
        square: "aspect-square",
        video: "aspect-video",
        auto: "",
    };
    return classMap[ratio];
};

/**
 * Handle image load error
 */
export const handleImageError = (
    event: React.SyntheticEvent<HTMLImageElement, Event>
): void => {
    const img = event.currentTarget;
    if (img.src !== FALLBACK_IMAGE) {
        img.src = FALLBACK_IMAGE;
    }
};

/**
 * Handle avatar image load error
 */
export const handleAvatarImageError = (
    event: React.SyntheticEvent<HTMLImageElement, Event>
): void => {
    const img = event.currentTarget;
    if (img.src !== AVATAR_FALLBACK) {
        img.src = AVATAR_FALLBACK;
    }
};

/**
 * Preload image
 */
export const preloadImage = (url: string): Promise<void> => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve();
        img.onerror = () => reject(new Error(`Failed to load image: ${url}`));
        img.src = url;
    });
};

/**
 * Get image loading priority for Performance metrics
 */
export const getImageLoading = (
    priority: "high" | "normal" | "low" = "normal"
): "eager" | "lazy" => {
    return priority === "high" ? "eager" : "lazy";
};
