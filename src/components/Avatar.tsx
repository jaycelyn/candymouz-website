import { ImgHTMLAttributes } from "react";
import { handleAvatarImageError, AVATAR_FALLBACK } from "../utils/imageUtils";

interface AvatarProps extends ImgHTMLAttributes<HTMLImageElement> {
    /**
     * Avatar image source URL
     */
    src?: string;

    /**
     * Avatar alt text
     */
    alt?: string;

    /**
     * Avatar size
     * @default 'md'
     */
    size?: "xs" | "sm" | "md" | "lg" | "xl";

    /**
     * Avatar variant
     * @default 'circle'
     */
    variant?: "circle" | "square" | "rounded";

    /**
     * Show border
     * @default true
     */
    border?: boolean;

    /**
     * Border color
     * @default 'white'
     */
    borderColor?: "white" | "brand-terracotta" | "brand-brown";

    /**
     * Background color when no image
     * @default 'brand-ginger'
     */
    bgColor?: string;

    /**
     * Custom className to merge
     */
    className?: string;
}

const Avatar = ({
    src,
    alt = "Avatar",
    size = "md",
    variant = "circle",
    border = true,
    borderColor = "white",
    bgColor = "bg-brand-ginger",
    className = "",
    ...props
}: AvatarProps) => {
    // Size mapping
    const sizeMap: Record<string, string> = {
        xs: "w-6 h-6",
        sm: "w-8 h-8",
        md: "w-10 h-10",
        lg: "w-12 h-12",
        xl: "w-16 h-16",
    };

    // Variant mapping (border radius)
    const variantMap: Record<string, string> = {
        circle: "rounded-full",
        square: "rounded-none",
        rounded: "rounded-lg",
    };

    // Border color mapping
    const borderColorMap: Record<string, string> = {
        white: "border-white",
        "brand-terracotta": "border-brand-terracotta",
        "brand-brown": "border-brand-brown",
    };

    // Border width based on size
    const borderWidth = size === "xs" ? "border" : size === "sm" ? "border" : "border-2";

    const sizeClass = sizeMap[size];
    const variantClass = variantMap[variant];
    const borderClass = border ? `${borderWidth} ${borderColorMap[borderColor]}` : "";

    return (
        <div
            className={`
        relative flex-shrink-0
        ${sizeClass}
        ${variantClass}
        ${bgColor}
        ${borderClass}
        overflow-hidden
        shadow-sm
        hover:opacity-90 transition-opacity cursor-pointer
        ${className}
      `.trim()}
        >
            {src ? (
                <img
                    src={src}
                    alt={alt}
                    onError={handleAvatarImageError}
                    className="w-full h-full object-cover"
                    {...props}
                />
            ) : (
                <img
                    src={AVATAR_FALLBACK}
                    alt={alt}
                    className="w-full h-full object-cover"
                    {...props}
                />
            )}
        </div>
    );
};

export default Avatar;
