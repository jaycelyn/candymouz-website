import { motion } from "motion/react";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Button from "../components/Button";
import { Leaf, Heart, Users, Lightbulb } from "lucide-react";

const OurStory = () => {
    const values = [
        {
            icon: <Leaf className="w-8 h-8 text-brand-terracotta" />,
            title: "Pure & Natural Goodness",
            description: "Kami percaya pada kekuatan alam. Setiap produk diformulasikan dari bahan-bahan pilihan yang bersih dan efektif..",
        },
        {
            icon: <Heart className="w-8 h-8 text-brand-terracotta" />,
            title: "Your Wellness, Our Priority",
            description: "Kesehatan dan Kesenanganmu Adalah Prioritas Kami.",
        },
        {
            icon: <Users className="w-8 h-8 text-brand-terracotta" />,
            title: "Made for Everyone",
            description: "Bukan Cuma Brand, Tapi Penggerak Untuk Perubahan Hidup Sehat Yang Nyata.",
        },
        {
            icon: <Lightbulb className="w-8 h-8 text-brand-terracotta" />,
            title: "Innovation",
            description: "Perpaduan Kearifan Lokal dan Ilmu Pengetahuan Modern Menghadirkan Solusi Efektif Yang Relevan.",
        },
    ];

    return (
        <div>
            <Hero
                title="Cerita Kami"
                subtitle="Candymouz: Cara Baru Menjalani Siklusmu dengan Lebih Nyaman"
                layout="centered"
            />

            <div className="px-8 md:px-16 py-24">
                {/* Mission Section */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto mb-24"
                >
                    <h2 className="text-4xl font-bold mb-6 text-brand-brown">Misi Kami</h2>
                    <p className="text-lg opacity-80 leading-relaxed mb-4">
                        Di Candymouz, kami percaya bahwa kesehatan saat siklus menstruasi seharusnya terasa sederhana, alami, dan mudah diakses oleh semua orang. Misi kami adalah menghadirkan cara baru dalam menghadapi siklus menstruasi melalui produk yang efektif, berbasis sains, serta mendukung keseimbangan tubuh dan pikiran.
                    </p>
                    <p className="text-lg opacity-80 leading-relaxed">
                        Didirikan pada tahun 2026, Candymouz memadukan kearifan tradisional jahe dengan ilmu nutrisi modern untuk menciptakan produk yang benar-benar memberikan manfaat nyata dalam kehidupan sehari-hari.
                    </p>
                </motion.div>

                {/* Values Grid */}
                <div className="mb-24">
                    <h2 className="text-4xl font-bold mb-12 text-brand-brown text-center">Our Values</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {values.map((value, i) => (
                            <Card key={i} delay={i * 0.1} className="text-center flex flex-col items-center gap-4">
                                <div className="p-3 bg-brand-cream rounded-2xl">{value.icon}</div>
                                <h3 className="font-bold text-lg">{value.title}</h3>
                                <p className="text-sm opacity-70">{value.description}</p>
                            </Card>
                        ))}
                    </div>
                </div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="bg-brand-bg-wave/50 rounded-3xl p-12 text-center"
                >
                    <h2 className="text-3xl font-bold mb-4">Bergabung Dengan Komunitas Kami</h2>
                    <p className="text-lg opacity-80 mb-8 max-w-2xl mx-auto">
                        Jadilah Bagian Dari Gerakan Candymouz. Bagikan Pengalaman Anda, Saling Belajar, dan Temukan Kekuatan Dalam Menjaga Kesehatan Bersama.
                    </p>
                    <Button size="lg">Get Started Today</Button>
                </motion.div>
            </div>
        </div>
    );
};

export default OurStory;
