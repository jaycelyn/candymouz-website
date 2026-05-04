import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { Droplets, Leaf, Heart, Cloudy, Calendar } from "lucide-react";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Button from "../components/Button";
import Image from "../components/Image";

const Home = () => {
    const [care, setCare] = useState({
        percent: 70,
        title: "",
        feeling: "",
        tip: ""
    });

    const [animatedPercent, setAnimatedPercent] = useState(0);

    // ⏰ TIME-BASED CONTENT
    useEffect(() => {
        const hour = new Date().getHours();

        if (hour >= 5 && hour < 12) {
            setCare({
                percent: 80,
                title: "Morning Boost ☀️",
                feeling: "Fresh",
                tip: "Mulai hari dengan energi positif!"
            });
        } else if (hour >= 12 && hour < 18) {
            setCare({
                percent: 65,
                title: "Stay Balanced 🌤️",
                feeling: "Okay",
                tip: "Jangan lupa minum & jaga energi ya"
            });
        } else {
            setCare({
                percent: 50,
                title: "Time to Recharge 🌙",
                feeling: "Tired",
                tip: "Istirahat dulu, kamu udah hebat hari ini"
            });
        }
    }, []);

    // 🎬 ANIMATION (progress naik pelan)
    useEffect(() => {
        let start = 0;
        const end = care.percent;

        const duration = 1000;
        const stepTime = 10;
        const step = end / (duration / stepTime);

        const interval = setInterval(() => {
            start += step;
            if (start >= end) {
                start = end;
                clearInterval(interval);
            }
            setAnimatedPercent(start);
        }, stepTime);

        return () => clearInterval(interval);
    }, [care.percent]);

    const HeroImage = (
        <div className="relative w-80 h-80 bg-brand-bg-wave rounded-full flex items-center justify-center p-8 organic-blob overflow-hidden shadow-2xl">
            <div className="absolute inset-0 bg-brand-ginger/10 animate-pulse" />
            <div className="z-10 text-center">
                <Cloudy className="w-24 h-24 text-brand-terracotta mb-4 mx-auto" />
                <div className="text-xl font-bold text-brand-brown">Kekuatan Jahe Alami</div>
                <p className="text-xs opacity-60 mt-2">Dukungan Harian untuk Tubuhmu</p>
            </div>
        </div>
    );

    return (
        <div>
            <Hero
                title={
                    <>
                        Welcome, Mouzies!<br />
                        Temukan solusi menyenangkan bersama Candymouz
                    </>
                }
                actions={<Button size="lg">Cobain Candymouz Sekarang!</Button>}
                image={HeroImage}
            />

            <div className="px-8 md:px-16 -mt-16 relative z-20">
                <div className="flex flex-col lg:flex-row gap-6 items-stretch">

                    {/* 🔥 UPDATED CARD */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 }}
                        className="flex-1 bg-white rounded-[32px] p-8 shadow-sm flex items-center gap-8 border border-black/5"
                    >
                        <div className="relative w-28 h-28 flex-shrink-0">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle
                                    cx="56"
                                    cy="56"
                                    r="48"
                                    fill="transparent"
                                    stroke="#F2EADF"
                                    strokeWidth="10"
                                />
                                <circle
                                    cx="56"
                                    cy="56"
                                    r="48"
                                    fill="transparent"
                                    stroke="#8B5E3C"
                                    strokeWidth="10"
                                    strokeDasharray={2 * Math.PI * 48}
                                    strokeDashoffset={2 * Math.PI * 48 * (1 - animatedPercent / 100)}
                                    strokeLinecap="round"
                                />
                            </svg>

                            <div className="absolute inset-0 flex flex-col items-center justify-center leading-none">
                                <span className="text-xs uppercase font-bold opacity-40">Level</span>
                                <span className="text-2xl font-bold">{Math.round(animatedPercent)}%</span>
                                <span className="text-[10px] opacity-40">today</span>
                            </div>
                        </div>

                        <div>
                            <div className="flex items-center justify-between mb-4">
                                <h3 className="flex items-center gap-2 font-bold text-lg">
                                    {care.title}
                                </h3>
                                <Calendar size={18} className="opacity-40" />
                            </div>

                            <div className="space-y-1">
                                <p className="text-base font-medium">
                                    Mood: <span className="opacity-60 font-normal">{care.feeling}</span>
                                </p>
                                <p className="text-base font-medium">
                                    Tip: <span className="opacity-60 font-normal">{care.tip}</span>
                                </p>
                            </div>
                        </div>
                    </motion.div>

                    {/* Benefit Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 flex-[1.5]">
                        {[
                            { icon: <Droplets className="text-brand-terracotta" />, text: "Meredakan Nyeri Menstruasi Secara Alami" },
                            { icon: <Leaf className="text-brand-terracotta" />, text: "Mendukung Asupan Besi" },
                            { icon: <Heart className="text-brand-terracotta" />, text: "Peningkatan Mood & Kenyamanan" },
                        ].map((benefit, i) => (
                            <Card key={i} delay={0.5 + i * 0.1} className="text-center flex flex-col items-center justify-center gap-4">
                                <div className="w-12 h-12 bg-brand-cream rounded-2xl flex items-center justify-center organic-blob">
                                    {benefit.icon}
                                </div>
                                <p className="text-sm font-semibold leading-tight px-2">{benefit.text}</p>
                            </Card>
                        ))}
                    </div>
                </div>
            </div>

            {/* Testimonial */}
            <div className="px-8 md:px-16 py-16">
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    className="bg-white/50 backdrop-blur-sm rounded-full py-4 pr-12 pl-4 flex items-center gap-8 max-w-4xl mx-auto shadow-sm border border-white/40"
                >
                    <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md flex-shrink-0">
                        <Image
                            src="https://images.unsplash.com/photo-1559839734-2b71f1e3c770?auto=format&fit=crop&q=80&w=200&h=200"
                            alt="Expert"
                            ratio="square"
                            fit="cover"
                            rounded="full"
                            priority="high"
                        />
                    </div>
                    <p className="text-xl md:text-2xl font-display italic text-brand-brown/90 leading-tight">
                        "Candymouz: Cara Baru Menjalani Siklusmu Lebih Nyaman."
                    </p>
                </motion.div>
            </div>
        </div>
    );
};

export default Home;