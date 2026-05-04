import { ReactNode } from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

interface RootLayoutProps {
    children: ReactNode;
}

const RootLayout = ({ children }: RootLayoutProps) => (
    <div className="min-h-screen flex flex-col bg-brand-cream selection:bg-brand-terracotta/20">
        <Navbar />
        <main className="flex-1">
            {children}
        </main>
        <Footer />

        {/* Ambient background decoration */}
        <div className="fixed bottom-0 left-0 -z-50 w-full h-1/2 opacity-20 pointer-events-none overflow-hidden">
            <div className="absolute bottom-[-10%] left-[-10%] w-[40%] aspect-square bg-brand-terracotta/20 organic-blob blur-3xl opacity-30" />
            <div className="absolute top-[20%] right-[-10%] w-[50%] aspect-square bg-brand-bg-wave organic-blob blur-[100px]" />
        </div>
    </div>
);

export default RootLayout;
