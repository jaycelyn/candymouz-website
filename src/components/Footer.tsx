import { Facebook, Instagram, Youtube } from "lucide-react";

const Footer = () => (
    <footer className="px-8 md:px-16 py-12 mt-auto border-t border-brand-brown/10 flex flex-col md:flex-row items-center justify-between gap-8 bg-brand-bg-wave/30">
        <div className="flex items-center gap-6">
            <button className="opacity-60 hover:opacity-100 cursor-pointer transition-opacity hover:text-brand-terracotta">
                <Facebook size={20} />
            </button>
            <button className="font-bold opacity-60 hover:opacity-100 cursor-pointer transition-opacity hover:text-brand-terracotta text-lg">
                𝕏
            </button>
            <button className="opacity-60 hover:opacity-100 cursor-pointer transition-opacity hover:text-brand-terracotta">
                <Instagram size={20} />
            </button>
            <button className="opacity-60 hover:opacity-100 cursor-pointer transition-opacity hover:text-brand-terracotta">
                <Youtube size={20} />
            </button>
        </div>

        <div className="flex flex-wrap justify-center gap-x-8 gap-y-4 text-sm font-medium opacity-60">
            <a href="#" className="hover:text-brand-terracotta transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-brand-terracotta transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-brand-terracotta transition-colors">Shipping</a>
            <a href="#" className="hover:text-brand-terracotta transition-colors">Newsletter Sign-Up</a>
        </div>
    </footer>
);

export default Footer;
