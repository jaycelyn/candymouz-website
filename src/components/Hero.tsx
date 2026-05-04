import { motion } from "motion/react";
import { ReactNode } from "react";

interface HeroProps {
    title: ReactNode;
    subtitle?: ReactNode;
    actions?: ReactNode;
    image?: ReactNode;
    layout?: "default" | "centered" | "image-left";
}

const Hero = ({ title, subtitle, actions, image, layout = "default" }: HeroProps) => {
    const centered = layout === "centered";
    const imageLeft = layout === "image-left";

    return (
        <div className="relative px-8 md:px-16 pt-12 pb-24 overflow-hidden">
            {/* Background Waves */}
            <div className="absolute top-0 right-0 -z-10 w-full h-full opacity-30 select-none pointer-events-none">
                <svg viewBox="0 0 1000 1000" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
                    <path
                        fill="#8B5E3C"
                        d="M874,582.5Q800,665,715,704Q630,743,534.5,753.5Q439,764,364.5,710.5Q290,657,253,578.5Q216,500,250,422.5Q284,345,357,284Q430,223,521.5,230Q613,237,688.5,286.5Q764,336,856,418Q948,500,874,582.5Z"
                        className="opacity-10"
                    />
                </svg>
            </div>

            {centered ? (
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="max-w-3xl mx-auto text-center"
                >
                    <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] mb-6 text-brand-brown">
                        {title}
                    </h1>
                    {subtitle && <p className="text-xl opacity-70 mb-8">{subtitle}</p>}
                    {actions && <div className="flex justify-center gap-4 flex-wrap">{actions}</div>}
                </motion.div>
            ) : imageLeft ? (
                <div className="grid md:grid-cols-2 items-center gap-12">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative flex justify-center order-first md:order-last"
                    >
                        {image}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-xl"
                    >
                        <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] mb-8 text-brand-brown">
                            {title}
                        </h1>
                        {subtitle && <p className="text-lg opacity-70 mb-8">{subtitle}</p>}
                        {actions && <div className="flex gap-4">{actions}</div>}
                    </motion.div>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 items-center gap-12">
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="max-w-xl"
                    >
                        <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] mb-8 text-brand-brown">
                            {title}
                        </h1>
                        {subtitle && <p className="text-lg opacity-70 mb-8">{subtitle}</p>}
                        {actions && <div className="flex gap-4">{actions}</div>}
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative flex justify-center"
                    >
                        {image}
                    </motion.div>
                </div>
            )}
        </div>
    );
};

export default Hero;
