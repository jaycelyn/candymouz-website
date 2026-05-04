import { motion } from "motion/react";
import { Calendar, User, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom"; // ✅ TAMBAH INI
import Hero from "../components/Hero";
import Card from "../components/Card";
import Image from "../components/Image";

const Blog = () => {
    const articles = [
        {
            id: 1,
            slug: "understanding-cycle", // ✅ TAMBAH INI
            title: "Pahami siklusmu",
            excerpt: "Kenali fase-fase siklusmu dan pahami bagaimana tubuhmu berubah setiap bulannya.",
            author: "Candymouz Team",
            date: "May 3, 2026",
            category: "Health",
            image: "https://images.unsplash.com/photo-1584515933487-779824d29309",
        },
        {
            id: 2,
            slug: "ginger-molasses",
            title: "Kenapa Jahe & Molasses?",
            excerpt: "Perpaduan bahan alami yang bantu meredakan nyeri sekaligus dukung kebutuhan nutrisi tubuh.",
            author: "Candymouz Team",
            date: "May 10, 2026",
            category: "Wellness",
            image: "https://images.unsplash.com/photo-1495627866556-9e51a8b129e3?auto=format&fit=crop&q=80&w=600&h=400",
        },
        {
            id: 3,
            slug: "nutrition-tips",
            title: "Tips Nutrisi Agar Tetap Fit Saat Menstruasi",
            excerpt: "Tips sederhana biar tetap fit, nyaman, dan berenergi selama masa menstruasi.",
            author: "Candymouz Team",
            date: "May 5, 2026",
            category: "Nutrition",
            image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=600&h=400",
        },
        {
            id: 4,
            slug: "candymouz-intro",
            title: "Candymouz: Cara Simpel Hadapi Nyeri Haid",
            excerpt: "Cara baru yang lebih praktis dan alami untuk menjalani siklus tanpa drama.",
            author: "Candymouz Team",
            date: "April 28, 2026",
            category: "Community",
            image: "https://i.ibb.co.com/9k6875qc/Chat-GPT-Image-May-3-2026-03-55-45-PM.png",
        },
    ];

    return (
        <div>
            <Hero
                title="Blog Kami"
                subtitle="Wawasan, tips, dan cerita seputar kesehatan dan siklus menstruasi"
                layout="centered"
            />

            <div className="px-8 md:px-16 pb-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    {articles.map((article, i) => (
                        <Link key={article.id} to={`/blog/${article.slug}`}> {/* ✅ INI YANG BIKIN KLIK */}
                            <motion.div
                                whileHover={{ y: -5 }}
                                className="cursor-pointer"
                            >
                                <Card delay={i * 0.1} className="flex flex-col overflow-hidden hover:shadow-lg transition-shadow group">
                                    
                                    <div className="aspect-video overflow-hidden rounded-2xl bg-brand-bg-wave mb-4">
                                        <Image
                                            src={article.image}
                                            alt={article.title}
                                            ratio="video"
                                            fit="cover"
                                            rounded="lg"
                                            className="group-hover:scale-110 transition-transform duration-300"
                                        />
                                    </div>

                                    <span className="inline-block text-xs font-semibold text-brand-terracotta bg-brand-cream px-3 py-1 rounded-full w-fit mb-2">
                                        {article.category}
                                    </span>

                                    <h3 className="text-xl font-bold mb-2 leading-tight group-hover:text-brand-terracotta transition-colors">
                                        {article.title}
                                    </h3>

                                    <p className="text-sm opacity-70 mb-4 flex-1">{article.excerpt}</p>

                                    <div className="flex items-center justify-between text-xs opacity-60 pt-4 border-t border-black/5">
                                        <div className="flex items-center gap-4">
                                            <span className="flex items-center gap-1">
                                                <User size={14} />
                                                {article.author}
                                            </span>
                                            <span className="flex items-center gap-1">
                                                <Calendar size={14} />
                                                {article.date}
                                            </span>
                                        </div>
                                        <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                                    </div>

                                </Card>
                            </motion.div>
                        </Link>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Blog;