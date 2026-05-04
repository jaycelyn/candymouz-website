import { motion } from "motion/react";
import { Heart, Zap, Leaf, Shield, Sparkles, ShoppingCart } from "lucide-react";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Button from "../components/Button";
import jahe from "../components/img/jahe-kematian.png";

const Shop = () => {
    // ============================================
    // BENEFITS SECTION DATA
    // ============================================
    const benefits = [
        {
            icon: Zap,
            title: "Mengurangi Rasa Sakit Haid",
            description: "Rumus anti-inflamasi alami menargetkan dismenore secara efektif",
        },
        {
            icon: Leaf,
            title: "Kekuatan Jahe Merah",
            description: "Berisi gingerol & shogaol untuk mengurangi produksi prostaglandin",
        },
        {
            icon: Heart,
            title: "Dukungan Zat Besi",
            description: "Blackstrap molasses menyediakan zat besi alami untuk mencegah anemia ringan",
        },
        {
            icon: Sparkles,
            title: "Mudah Dikonsumsi",
            description: "Bentuk permen yang praktis—nikmati saja seperti camilan manis biasa",
        },
    ];

    // ============================================
    // INGREDIENTS DATA
    // ============================================
    const ingredients = [
        {
            name: "Red Ginger (Zingiber officinale)",
            role: "Active Anti-Inflammatory",
            description:
                "Ramuan alami yang bantu meredakan nyeri haid. Kandungan alaminya bekerja dengan mengurangi zat pemicu kram di tubuh, jadi rasa sakitnya bisa lebih ringan. Bahan ini juga sudah lama digunakan dalam pengobatan tradisional di Asia.",
        },
        {
            name: "Blackstrap Molasses",
            role: "Natural Sweetener + Iron Source",
            description:
                "Mengandung zat besi, kalsium, dan mineral yang mudah diserap tubuh. Membantu menjaga kondisi tubuh saat menstruasi, ketika kadar zat besi biasanya menurun. Selain itu, memberikan rasa manis alami sekaligus nutrisi yang dibutuhkan tubuh.",
        },
    ];

    // ============================================
    // WHY IT'S DIFFERENT DATA
    // ============================================
    const comparisons = [
        {
            aspek: "Format",
            tradisional: "Pil, Tablet, atau Cairan",
            candymouz: "Permen Herbal Alami",
        },
        {
            aspek: "Bahan-Bahan",
            tradisional: "Senyawa sintetis",
            candymouz: "100% bahan alami",
        },
        {
            aspek: "Daya Tarik",
            tradisional: "Terasa Aman & Terpercaya",
            candymouz: "Nyaman dan Praktis Digunakan",
        },
        {
            aspek: "Dukungan Zat Besi",
            tradisional: "Tidak Termasuk",
            candymouz: "Dibuat Dengan Molase",
        },
    ];

    return (
        <div className="w-full">
            {/* ============================================ */}
            {/* HERO SECTION */}
            {/* ============================================ */}
            <Hero
                title="Candymouz"
                subtitle="Solusi menyenangkan untuk meredakan nyeri menstruasi, diformulasikan khusus bagi remaja dan wanita muda"
                layout="centered"
                actions={
                    <div className="flex gap-4 flex-wrap justify-center">
                        <Button variant="primary" size="md" className="flex items-center gap-2">
                            <ShoppingCart size={20} />
                            Buy Now
                        </Button>
                        <Button variant="outline" size="md">
                            Learn More
                        </Button>
                    </div>
                }
            />

            {/* ============================================ */}
            {/* ABOUT SECTION */}
            {/* ============================================ */}
            <section className="px-8 md:px-16 py-24 bg-gradient-to-b from-transparent to-brand-cream/20">
                <div className="max-w-4xl mx-auto">
                    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }} viewport={{ once: true }}>
                        <h2 className="text-4xl md:text-5xl font-bold text-brand-brown mb-8 text-center">
                            APA SIH MASALAHNYA?
                        </h2>
                        <div className="grid md:grid-cols-2 gap-12 items-center">
                            <div>
                                <img
                                    src={jahe}
                                    alt="Red Ginger"
                                    className="w-full rounded-3xl shadow-lg"
                                />
                            </div>
                            <div>
                                <p className="text-lg opacity-80 mb-6 leading-relaxed">
                                   Kalian tau ga sih, kalau dismenore itu jadi sakit yang ganggu banget. apalagi buat cewe-cewe kaya kita? itu kan ganggu banget dan bisa bikin:
                                </p>
                                <ul className="space-y-3 mb-8">
                                    <li className="flex gap-3 items-start">
                                        <span className="text-brand-terracotta font-bold text-xl">•</span>
                                        <span className="opacity-75">Tidak masuk sekolah atau mengikuti kegiatan penting.</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <span className="text-brand-terracotta font-bold text-xl">•</span>
                                        <span className="opacity-75">Ketergantungan pada obat penghilang rasa sakit sintetis</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <span className="text-brand-terracotta font-bold text-xl">•</span>
                                        <span className="opacity-75">Kekurangan zat besi akibat menstruasi yang rutin</span>
                                    </li>
                                    <li className="flex gap-3 items-start">
                                        <span className="text-brand-terracotta font-bold text-xl">•</span>
                                        <span className="opacity-75">Keterbatasan alternatif alami</span>
                                    </li>
                                </ul>
                                <p className="text-lg opacity-80 leading-relaxed">
                                    <span className="font-semibold text-brand-terracotta">Candymouz dirancang untuk mengubah hal itu.</span> Solusi praktis dan alami yang menyatu dengan sempurna ke dalam kehidupan Kalian.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* ============================================ */}
            {/* BENEFITS SECTION */}
            {/* ============================================ */}
            <section className="px-8 md:px-16 py-24">
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="max-w-6xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-brand-brown mb-4 text-center">
                        Kok Bisa Candymouz Ngaruh?
                    </h2>
                    <p className="text-lg opacity-70 text-center mb-16 max-w-2xl mx-auto">
                        Perpaduan bahan alami yang diracik dengan cermat, menggabungkan kearifan tradisional dan sentuhan ilmu modern.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {benefits.map((benefit, i) => {
                            const Icon = benefit.icon;
                            return (
                                <Card key={i} delay={i * 0.1}>
                                    <motion.div
                                        initial={{ scale: 0.8, opacity: 0 }}
                                        whileInView={{ scale: 1, opacity: 1 }}
                                        transition={{ duration: 0.5, delay: i * 0.1 }}
                                        viewport={{ once: true }}
                                        className="flex flex-col items-center text-center"
                                    >
                                        <div className="w-16 h-16 bg-brand-terracotta/10 rounded-full flex items-center justify-center mb-4">
                                            <Icon size={32} className="text-brand-terracotta" />
                                        </div>
                                        <h3 className="text-xl font-bold text-brand-brown mb-3">{benefit.title}</h3>
                                        <p className="text-sm opacity-70 leading-relaxed">{benefit.description}</p>
                                    </motion.div>
                                </Card>
                            );
                        })}
                    </div>
                </motion.div>
            </section>

            {/* ============================================ */}
            {/* INGREDIENTS SECTION */}
            {/* ============================================ */}
            <section className="px-8 md:px-16 py-24 bg-brand-cream/30">
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="max-w-5xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-brand-brown mb-4 text-center">
                        Eh Eh Tau Ga Sih, Diem Diem Permen Kita Ada...
                    </h2>
                    <p className="text-lg opacity-70 text-center mb-16 max-w-2xl mx-auto">
                        Setiap bahan memiliki tujuan dalam meredakan nyeri dan mendukung kesehatan Anda.
                    </p>

                    <div className="space-y-8">
                        {ingredients.map((ingredient, i) => (
                            <motion.div
                                key={i}
                                initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                transition={{ duration: 0.6, delay: i * 0.1 }}
                                viewport={{ once: true }}
                            >
                                <Card className="border-l-4 border-l-brand-terracotta">
                                    <div className="flex items-start gap-6">
                                        <div className="flex-shrink-0">
                                            <Leaf className="text-brand-terracotta" size={40} />
                                        </div>
                                        <div className="flex-1">
                                            <h3 className="text-2xl font-bold text-brand-brown mb-2">
                                                {ingredient.name}
                                            </h3>
                                            <p className="text-sm font-semibold text-brand-terracotta mb-3">
                                                {ingredient.role}
                                            </p>
                                            <p className="text-base opacity-75 leading-relaxed">
                                                {ingredient.description}
                                            </p>
                                        </div>
                                    </div>
                                </Card>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </section>

            {/* ============================================ */}
            {/* WHY IT'S DIFFERENT SECTION */}
            {/* ============================================ */}
            <section className="px-8 md:px-16 py-24">
                <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} transition={{ duration: 0.6 }} viewport={{ once: true }} className="max-w-5xl mx-auto">
                    <h2 className="text-4xl md:text-5xl font-bold text-brand-brown mb-4 text-center">
                        Candymouz vs. Solusi Tradisional
                    </h2>
                    <p className="text-lg opacity-70 text-center mb-16 max-w-2xl mx-auto">
                        Mengapa Candymouz Menonjol di Pasaran?
                    </p>

                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b-2 border-brand-terracotta">
                                    <th className="text-left py-4 px-4 font-bold text-brand-brown">Aspect</th>
                                    <th className="text-left py-4 px-4 font-bold text-brand-brown">Traditional Solutions</th>
                                    <th className="text-left py-4 px-4 font-bold text-brand-terracotta">Candymouz</th>
                                </tr>
                            </thead>
                            <tbody>
                                {comparisons.map((comp, i) => (
                                    <motion.tr
                                        key={i}
                                        initial={{ opacity: 0 }}
                                        whileInView={{ opacity: 1 }}
                                        transition={{ duration: 0.4, delay: i * 0.05 }}
                                        viewport={{ once: true }}
                                        className="border-b border-gray-200 hover:bg-brand-cream/50 transition-colors"
                                    >
                                        <td className="py-4 px-4 font-semibold text-brand-brown">{comp.aspek}</td>
                                        <td className="py-4 px-4 opacity-70">{comp.tradisional}</td>
                                        <td className="py-4 px-4 font-semibold text-brand-terracotta">{comp.candymouz}</td>
                                    </motion.tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </motion.div>
            </section>

            {/* ============================================ */}
            {/* CTA SECTION */}
            {/* ============================================ */}
            <section className="px-8 md:px-16 py-24 bg-gradient-to-r from-brand-terracotta/10 via-brand-cream/20 to-brand-terracotta/10">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto text-center"
                >
                    <h2 className="text-4xl md:text-5xl font-bold text-brand-brown mb-6">
                        Siap Ngerasain Bedanya?
                    </h2>
                    <p className="text-lg opacity-75 mb-10 leading-relaxed">
                        Let's go join ribuan remaja dan wanita muda yang telah merasakan manfaat Candymouz. Alami, praktis, dan dirancang khusus buat kamu!
                    </p>
                    <div className="flex gap-4 flex-wrap justify-center">
                        <Button variant="primary" size="lg" className="flex items-center gap-2">
                            <ShoppingCart size={20} />
                            Order Sekarang
                        </Button>
                        <Button variant="secondary" size="lg">
                            Bagikan Cerita Kamu
                        </Button>
                    </div>
                </motion.div>
            </section>
        </div>
    );
};

export default Shop;
