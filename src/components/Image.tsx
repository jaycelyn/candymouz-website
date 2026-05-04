import { useState, ImgHTMLAttributes } from "react";
import {
    handleImageError,
    getAspectRatioClass,
    getObjectFitClass,
    getImageLoading,
    FALLBACK_IMAGE,
} from "../utils/imageUtils";

interface ImageProps extends ImgHTMLAttributes<HTMLImageElement> {
    /**
     * Image source URL
     */
    src: string;

    /**
     * Image alt text (required for accessibility)
     */
    alt: string;

    /**
     * Aspect ratio: 'square' | 'video' | 'auto'
     * @default 'auto'
     */
    ratio?: "square" | "video" | "auto";

    /**
     * Object fit: 'cover' | 'contain' | 'fill'
     * cover = fill container, may crop
     * contain = fit entirely, may have empty space
     * fill = stretch to fill
     * @default 'cover'
     */
    fit?: "cover" | "contain" | "fill";

    /**
     * Border radius: 'none' | 'sm' | 'md' | 'lg' | 'xl' | 'full'
     * @default 'none'
     */
    rounded?: "none" | "sm" | "md" | "lg" | "xl" | "full";

    /**
     * Add shadow effect
     * @default false
     */
    shadow?: boolean;

    /**
     * Loading priority: 'high' | 'normal' | 'low'
     * high = eager, normal/low = lazy
     * @default 'normal'
     */
    priority?: "high" | "normal" | "low";

    /**
     * Show loading state
     * @default false
     */
    showLoading?: boolean;

    /**
     * Custom className to merge
     */
    className?: string;

    /**
     * Callback when image loads
     */
    onImageLoad?: () => void;

    /**
     * Callback when image fails to load
     */
    onImageError?: () => void;
}

const Image = ({
    src,
    alt,
    ratio = "auto",
    fit = "cover",
    rounded = "none",
    shadow = false,
    priority = "normal",
    showLoading = false,
    className = "",
    onImageLoad,
    onImageError,
    ...props
}: ImageProps) => {
    const [isLoading, setIsLoading] = useState(true);

    // Build rounded classes
    const roundedMap: Record<string, string> = {
        none: "",
        sm: "rounded-sm",
        md: "rounded-md",
        lg: "rounded-lg",
        xl: "rounded-xl",
        full: "rounded-full",
    };

    // Build shadow classes
    const shadowClass = shadow ? "shadow-md" : "";

    // Get aspect ratio class
    const aspectClass = getAspectRatioClass(ratio);

    // Get object fit class
    const fitClass = getObjectFitClass(fit);

    // Get loading attribute
    const loadingAttr = getImageLoading(priority);

    // Handle image load
    const handleLoad = () => {
        setIsLoading(false);
        onImageLoad?.();
    };

    // Handle image error with fallback
    const handleError = (e: React.SyntheticEvent<HTMLImageElement, Event>) => {
        handleImageError(e);
        setIsLoading(false);
        onImageError?.();
    };

    // Container class
    const containerClass = `
    relative
    ${aspectClass}
    ${roundedMap[rounded]}
    bg-brand-bg-wave
    overflow-hidden
    ${shadowClass}
    ${className}
  `.trim();

    return (
        <div className={containerClass}>
            <img
                src={src || FALLBACK_IMAGE}
                alt={alt}
                loading={loadingAttr}
                onLoad={handleLoad}
                onError={handleError}
                className={`
          w-full h-full
          ${fitClass}
          ${showLoading && isLoading ? "animate-pulse" : ""}
        `.trim()}
                {...props}
            />

            {/* Loading skeleton */}
            {showLoading && isLoading && (
                <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse" />
            )}
        </div>
    );
};

export default Image;
