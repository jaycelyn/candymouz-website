import { motion } from "motion/react";
import { MessageCircle, Users, Heart, Award } from "lucide-react";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Button from "../components/Button";

const Community = () => {
    const communityStats = [
        { icon: <Users size={28} />, number: "50+", label: "Mouzies Bergabung" },
        { icon: <MessageCircle size={28} />, number: "100+", label: "Percakapan Dimulai" },
        { icon: <Heart size={28} />, number: "95%", label: "Feedback Positif" },
        { icon: <Award size={28} />, number: "4.8★", label: "Dari Pengguna Awal" },
    ];

    const features = [
        {
            title: "Bagikan Ceritamu",
            description: "Berinteraksi dengan orang lain, berbagi pengalaman, dan belajar dari komunitas.",
            emoji: "📖",
        },
        {
            title: "Dapatkan Dukungan",
            description: "Dapatkan saran dan dukungan ahli dari spesialis kesehatan dan anggota komunitas kami.",
            emoji: "🤝",
        },
        {
            title: "Belajar Bersama",
            description: "Ikuti dan diskusi tentang siklus kesehatan dan kebugaran.",
            emoji: "📚",
        },
        {
            title: "Akses Eksklusif",
            description: "Dapatkan akses awal ke produk baru dan diskon khusus sebagai anggota komunitas.",
            emoji: "🎁",
        },
    ];

    return (
        <div>
            <Hero
                title="Komunitas Kami"
                subtitle="Yuk jadi bagian dari komunitas awal Candymouz. Tempat untuk berbagi cerita, tips, dan dukungan bareng."
                layout="centered"
            />

            {/* Stats Section */}
            <div className="px-8 md:px-16 py-24">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
                    {communityStats.map((stat, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: i * 0.1 }}
                            className="bg-white rounded-2xl p-6 text-center shadow-sm border border-black/5 hover:shadow-md transition-shadow"
                        >
                            <div className="flex justify-center mb-3 text-brand-terracotta">
                                {stat.icon}
                            </div>
                            <p className="text-3xl font-bold mb-1">{stat.number}</p>
                            <p className="text-sm opacity-70">{stat.label}</p>
                        </motion.div>
                    ))}
                </div>

                {/* Features Grid */}
                <div className="mb-24">
                    <h2 className="text-4xl font-bold mb-12 text-center">What You'll Experience</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        {features.map((feature, i) => (
                            <Card key={i} delay={i * 0.1} className="flex flex-col gap-4">
                                <div className="text-4xl">{feature.emoji}</div>
                                <h3 className="text-2xl font-bold">{feature.title}</h3>
                                <p className="opacity-70">{feature.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* Testimonials */}
                <div className="mb-24">
                    <h2 className="text-4xl font-bold mb-12 text-center">Cerita dari Komunitas</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {[
                            {
                                quote: "Candymouz completely changed how I experience my cycle. The community support is amazing!",
                                author: "Jessica M.",
                                role: "Community Member",
                            },
                            {
                                quote: "Finally found products and people who truly understand. This is more than a brand.",
                                author: "Sarah K.",
                                role: "Active Contributor",
                            },
                            {
                                quote: "The educational content and community discussions have been incredibly empowering.",
                                author: "Emma L.",
                                role: "Wellness Advocate",
                            },
                        ].map((testimonial, i) => (
                            <Card key={i} delay={i * 0.1} className="flex flex-col justify-between">
                                <p className="text-lg italic mb-4 leading-relaxed opacity-80">
                                    "{testimonial.quote}"
                                </p>
                                <div>
                                    <p className="font-bold">{testimonial.author}</p>
                                    <p className="text-sm opacity-60">{testimonial.role}</p>
                                </div>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* CTA */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="bg-brand-terracotta text-white rounded-3xl p-12 text-center"
                >
                    <h2 className="text-3xl font-bold mb-4">Siap Buat Gabung?</h2>
                    <p className="text-lg mb-8 max-w-2xl mx-auto opacity-90">
                        Yuk jadi bagian dari komunitas awal Candymouz. Tempat untuk berbagi cerita, tips, dan dukungan.
                    </p>
                    <Button variant="secondary" size="lg">
                        Bergabung dengan CandyMouz
                    </Button>
                </motion.div>
            </div>
        </div>
    );
};

export default Community;
