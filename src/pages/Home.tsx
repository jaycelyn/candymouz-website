import { motion } from "motion/react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { Droplets, Leaf, Heart, Sparkles } from "lucide-react";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Button from "../components/Button";
import Image from "../components/Image";

const Home = () => {
    const navigate = useNavigate();

    const [care, setCare] = useState({
        percent: 70,
        title: "",
        feeling: "",
        tip: ""
    });

    const [animatedPercent, setAnimatedPercent] = useState(0);

    // 🧸 MOUX STATE
    const [mouxText, setMouxText] = useState("hi mouzies 👀");
    const [bounce, setBounce] = useState(false);

    // 👀 CURSOR FOLLOW
    const [pos, setPos] = useState({ x: 0, y: 0 });

    // ✨ PERCENTAGE FINISH EFFECT
    const [percentFinished, setPercentFinished] = useState(false);

    useEffect(() => {
        const move = (e: MouseEvent) => {
            setPos({
                x: e.clientX,
                y: e.clientY
            });
        };

        window.addEventListener("mousemove", move);

        return () => {
            window.removeEventListener("mousemove", move);
        };
    }, []);

    // 🌙 TIME BASED CARE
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
                title: "Night Recharge 🌙",
                feeling: "Tired",
                tip: "Istirahat dulu ya, kamu hebat hari ini"
            });
        }
    }, []);

    // 📊 PERCENTAGE ANIMATION
    useEffect(() => {
        let start = 0;
        const end = care.percent;

        setAnimatedPercent(0);
        setPercentFinished(false);

        const interval = setInterval(() => {
            start += 1;

            if (start >= end) {
                start = end;
                clearInterval(interval);
                setPercentFinished(true);
            }

            setAnimatedPercent(start);
        }, 15);

        return () => clearInterval(interval);
    }, [care.percent]);

    // 🧸 MOUX INTERACTION
    const handleMouxClick = () => {
        setBounce(true);

        const lines = [
            "hehe aku Moux 🧸",
            "jangan lupa makan ya 🍬",
            "kamu kuat banget hari ini ✨",
            "candymouz mode ON 🍬",
            "aku jagain kamu 👀",
            "mouzies assemble!! 🧸"
        ];

        setMouxText(
            lines[Math.floor(Math.random() * lines.length)]
        );

        setTimeout(() => {
            setBounce(false);
        }, 400);
    };

    // 🍬 FLOATING DECORATIONS
    const floatingItems = [
        { icon: "✦", className: "top-20 left-[8%]", delay: 0 },
        { icon: "🍬", className: "top-32 right-[8%]", delay: 0.8 },
        { icon: "✦", className: "top-[55%] left-[4%]", delay: 1.5 },
        { icon: "🌿", className: "top-[65%] right-[5%]", delay: 0.4 },
        { icon: "·", className: "top-[40%] left-[18%]", delay: 1.1 },
        { icon: "✦", className: "top-[25%] right-[25%]", delay: 1.8 }
    ];

    // 🧸 HERO IMAGE
    const HeroImage = (
        <div className="relative w-72 h-72 sm:w-80 sm:h-80 lg:w-96 lg:h-96 bg-brand-bg-wave rounded-full flex items-center justify-center p-8 overflow-hidden shadow-2xl">

            {/* 🌙 Soft inner glow */}
            <motion.div
                animate={{
                    scale: [1, 1.05, 1],
                    opacity: [0.25, 0.4, 0.25]
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                }}
                className="absolute inset-0 bg-brand-ginger/10 rounded-full"
            />

            {/* ✨ Sparkles around Moux */}
            <motion.div
                animate={{
                    rotate: [0, 360]
                }}
                transition={{
                    duration: 25,
                    repeat: Infinity,
                    ease: "linear"
                }}
                className="absolute inset-8"
            >
                <Sparkles
                    size={18}
                    className="absolute top-4 right-8 text-brand-brown/30"
                />

                <Sparkles
                    size={14}
                    className="absolute bottom-12 left-4 text-brand-brown/20"
                />

                <Sparkles
                    size={12}
                    className="absolute top-1/2 right-2 text-brand-brown/20"
                />
            </motion.div>

            {/* 👀 CURSOR FOLLOW */}
            <motion.div
                animate={{
                    x: pos.x * 0.02,
                    y: pos.y * 0.02
                }}
                transition={{
                    type: "spring",
                    stiffness: 120,
                    damping: 15
                }}
                className="text-center z-10 relative"
            >

                {/* 💬 MOUX SPEECH BUBBLE */}
                <motion.div
                    initial={{
                        opacity: 0,
                        y: 8,
                        scale: 0.8
                    }}
                    animate={{
                        opacity: 1,
                        y: [0, -3, 0],
                        scale: 1
                    }}
                    transition={{
                        opacity: { duration: 0.5 },
                        scale: { duration: 0.5 },
                        y: {
                            duration: 2.5,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }
                    }}
                    className="absolute -top-7 left-1/2 -translate-x-1/2 bg-white/95 text-xs px-3 py-1.5 rounded-full shadow-md whitespace-nowrap"
                >
                    {mouxText}
                </motion.div>

                {/* 🧸 MOUX */}
                <motion.div
                    onClick={handleMouxClick}
                    animate={
                        bounce
                            ? {
                                scale: 1.1,
                                rotate: 6,
                                y: -8
                            }
                            : {
                                scale: [1, 1.02, 1],
                                rotate: [0, 1, -1, 0],
                                y: [0, -5, 0]
                            }
                    }
                    transition={
                        bounce
                            ? {
                                duration: 0.4
                            }
                            : {
                                duration: 3.5,
                                repeat: Infinity,
                                ease: "easeInOut"
                            }
                    }
                    whileHover={{
                        scale: 1.06
                    }}
                    className="w-40 h-40 sm:w-44 sm:h-44 mx-auto mb-4 rounded-full overflow-hidden shadow-2xl border-4 border-white/60 cursor-pointer"
                >
                    <img
                        src="https://i.ibb.co.com/4nyHwLZ3/maskot-mouz.png"
                        alt="Moux mascot"
                        className="w-full h-full object-cover"
                    />
                </motion.div>

                <div className="text-xl font-bold text-brand-brown">
                    Kekuatan Jahe Alami
                </div>

                <p className="text-xs opacity-60 mt-2">
                    dukungan harian untuk tubuhmu
                </p>
            </motion.div>
        </div>
    );

    return (
        <div className="relative overflow-hidden">

            {/* 🍬 FLOATING BACKGROUND DECORATIONS */}
            {floatingItems.map((item, index) => (
                <motion.div
                    key={index}
                    initial={{
                        opacity: 0
                    }}
                    animate={{
                        opacity: [0.2, 0.5, 0.2],
                        y: [0, -15, 0],
                        rotate: [0, 8, -8, 0]
                    }}
                    transition={{
                        duration: 4 + index * 0.5,
                        delay: item.delay,
                        repeat: Infinity,
                        ease: "easeInOut"
                    }}
                    className={`absolute ${item.className} text-brand-brown/30 text-xl pointer-events-none z-0`}
                >
                    {item.icon}
                </motion.div>
            ))}

            {/* ================= HERO ================= */}
            <Hero
                title={
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 35
                        }}
                        animate={{
                            opacity: 1,
                            y: 0
                        }}
                        transition={{
                            duration: 0.8,
                            ease: "easeOut"
                        }}
                        className="text-left"
                    >
                        Welcome, Mouzies!<br />
                        Temukan solusi menyenangkan bersama Candymouz
                    </motion.div>
                }

                actions={
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 20
                        }}
                        animate={{
                            opacity: 1,
                            y: 0
                        }}
                        transition={{
                            duration: 0.7,
                            delay: 0.35
                        }}
                        whileHover={{
                            y: -3
                        }}
                        whileTap={{
                            scale: 0.96
                        }}
                    >
                        <Button
                            size="lg"
                            onClick={() => navigate("/shop")}
                        >
                            Cobain Candymouz Sekarang!
                        </Button>
                    </motion.div>
                }

                image={HeroImage}
            />

            {/* ================= CARE ================= */}
            <div className="px-6 md:px-16 -mt-16 relative z-20">
                <div className="flex flex-col lg:flex-row gap-6 items-stretch">

                    {/* 📊 CARE CARD */}
                    <motion.div
                        initial={{
                            opacity: 0,
                            y: 40
                        }}
                        whileInView={{
                            opacity: 1,
                            y: 0
                        }}
                        viewport={{
                            once: true,
                            amount: 0.2
                        }}
                        transition={{
                            duration: 0.7
                        }}
                        className="flex-1 bg-white rounded-[32px] p-6 md:p-8 shadow-sm flex items-center gap-6 md:gap-8"
                    >

                        {/* CIRCLE */}
                        <motion.div
                            animate={
                                percentFinished
                                    ? {
                                        scale: [1, 1.04, 1]
                                    }
                                    : {}
                            }
                            transition={{
                                duration: 0.5
                            }}
                            className="w-24 h-24 md:w-28 md:h-28 relative shrink-0"
                        >
                            <svg className="w-full h-full -rotate-90">

                                {/* Background circle */}
                                <circle
                                    cx="56"
                                    cy="56"
                                    r="48"
                                    stroke="#eee"
                                    strokeWidth="10"
                                    fill="none"
                                />

                                {/* Animated circle */}
                                <motion.circle
                                    cx="56"
                                    cy="56"
                                    r="48"
                                    stroke="#8B5E3C"
                                    strokeWidth="10"
                                    fill="none"
                                    strokeDasharray={2 * Math.PI * 48}
                                    strokeDashoffset={
                                        2 *
                                        Math.PI *
                                        48 *
                                        (1 - animatedPercent / 100)
                                    }
                                    strokeLinecap="round"
                                />
                            </svg>

                            <div className="absolute inset-0 flex items-center justify-center">
                                <motion.span
                                    animate={
                                        percentFinished
                                            ? {
                                                scale: [1, 1.1, 1]
                                            }
                                            : {}
                                    }
                                    transition={{
                                        duration: 0.5
                                    }}
                                    className="text-2xl font-bold"
                                >
                                    {animatedPercent}%
                                </motion.span>
                            </div>
                        </motion.div>

                        {/* TEXT */}
                        <div className="flex flex-col gap-1">
                            <motion.h3
                                initial={{
                                    opacity: 0,
                                    x: 10
                                }}
                                whileInView={{
                                    opacity: 1,
                                    x: 0
                                }}
                                viewport={{
                                    once: true
                                }}
                                transition={{
                                    delay: 0.2
                                }}
                                className="font-bold text-lg text-brand-brown"
                            >
                                {care.title}
                            </motion.h3>

                            <p className="text-sm text-gray-700">
                                Mood:{" "}
                                <span className="opacity-70">
                                    {care.feeling}
                                </span>
                            </p>

                            <p className="text-sm text-gray-500">
                                {care.tip}
                            </p>
                        </div>
                    </motion.div>

                    {/* ================= BENEFITS ================= */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 flex-[1.5]">

                        {[
                            {
                                icon: <Droplets />,
                                text: "Meredakan Nyeri Menstruasi Dengan Alami"
                            },
                            {
                                icon: <Leaf />,
                                text: "Mendukung Asupan Besi"
                            },
                            {
                                icon: <Heart />,
                                text: "Meningkatkan Mood & Kenyamanan"
                            }
                        ].map((b, i) => (
                            <motion.div
                                key={i}
                                initial={{
                                    opacity: 0,
                                    y: 35
                                }}
                                whileInView={{
                                    opacity: 1,
                                    y: 0
                                }}
                                viewport={{
                                    once: true,
                                    amount: 0.2
                                }}
                                transition={{
                                    duration: 0.6,
                                    delay: i * 0.12
                                }}
                                whileHover={{
                                    y: -8,
                                    scale: 1.02
                                }}
                            >
                                <Card className="h-full text-center flex flex-col items-center justify-center gap-3 transition-shadow duration-300 hover:shadow-lg">

                                    {/* ICON */}
                                    <motion.div
                                        whileHover={{
                                            scale: 1.15,
                                            rotate: i === 1 ? 8 : i === 2 ? 5 : -5
                                        }}
                                        transition={{
                                            type: "spring",
                                            stiffness: 300
                                        }}
                                        className="text-brand-brown"
                                    >
                                        {b.icon}
                                    </motion.div>

                                    <p className="text-sm">
                                        {b.text}
                                    </p>

                                </Card>
                            </motion.div>
                        ))}

                    </div>
                </div>
            </div>

            {/* ================= TESTIMONIAL ================= */}
            <div className="px-6 md:px-16 py-16">

                <motion.div
                    initial={{
                        opacity: 0,
                        y: 30
                    }}
                    whileInView={{
                        opacity: 1,
                        y: 0
                    }}
                    viewport={{
                        once: true,
                        amount: 0.3
                    }}
                    transition={{
                        duration: 0.8
                    }}
                    whileHover={{
                        scale: 1.01
                    }}
                    className="bg-white/50 backdrop-blur-sm rounded-[32px] md:rounded-full py-5 pr-8 pl-5 flex flex-col md:flex-row items-center gap-6 md:gap-8 max-w-4xl mx-auto shadow-sm border border-white/40"
                >

                    <motion.div
                        whileHover={{
                            scale: 1.08,
                            rotate: 3
                        }}
                        className="w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-md shrink-0"
                    >
                        <Image
                            src="https://images.unsplash.com/photo-1559839734-2b71f1e3c770?auto=format&fit=crop&q=80&w=200&h=200"
                            alt="Expert"
                            ratio="square"
                            fit="cover"
                            rounded="full"
                        />
                    </motion.div>

                    <p className="text-lg md:text-xl italic text-brand-brown/90 text-center md:text-left">
                        "Candymouz: Cara Baru Menjalani Siklusmu Lebih Nyaman."
                    </p>

                </motion.div>
            </div>

        </div>
    );
};

export default Home;