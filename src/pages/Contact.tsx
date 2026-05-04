import { useState } from "react";
import { motion } from "motion/react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Button from "../components/Button";

const Contact = () => {
    const [formState, setFormState] = useState({
        name: "",
        email: "",
        subject: "",
        message: "",
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormState((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        // Handle form submission here
        console.log("Form submitted:", formState);
        setFormState({ name: "", email: "", subject: "", message: "" });
    };

    const contactInfo = [
        {
            icon: <Mail size={24} />,
            title: "Email",
            value: "hello@candymouz.com",
            link: "mailto:hello@candymouz.com",
        },
        {
            icon: <Phone size={24} />,
            title: "Phone",
            value: "+1 (555) 123-4567",
            link: "tel:+15551234567",
        },
        {
            icon: <MapPin size={24} />,
            title: "Address",
            value: "Salatiga, JAWA TENGAH, INDONESIA",
            link: "#",
        },
    ];

    return (
        <div>
            <Hero
                title="Yuk, Ngobrol"
                subtitle="Kami senang mendengar dari Anda. Jangan ragu untuk menghubungi kami jika ada pertanyaan atau masukan."
                layout="centered"
            />

            <div className="px-8 md:px-16 pb-24">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-5xl mx-auto">
                    {/* Contact Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                    >
                        <h2 className="text-3xl font-bold mb-8">Kirim Pesan kepada Kami</h2>
                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div>
                                <label className="block text-sm font-semibold mb-2">Nama</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formState.name}
                                    onChange={handleChange}
                                    required
                                    placeholder="Nama Anda"
                                    className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-brand-terracotta bg-white transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formState.email}
                                    onChange={handleChange}
                                    required
                                    placeholder="your.email@example.com"
                                    className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-brand-terracotta bg-white transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2">Subjek</label>
                                <input
                                    type="text"
                                    name="subject"
                                    value={formState.subject}
                                    onChange={handleChange}
                                    required
                                    placeholder="Apa yang Ingin Disampaikan?"
                                    className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-brand-terracotta bg-white transition-all"
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-semibold mb-2">Pesan</label>
                                <textarea
                                    name="message"
                                    value={formState.message}
                                    onChange={handleChange}
                                    required
                                    placeholder="Ceritakan apa yang ada di pikiran Anda..."
                                    rows={5}
                                    className="w-full px-4 py-3 rounded-xl border border-black/10 focus:outline-none focus:ring-2 focus:ring-brand-terracotta bg-white transition-all resize-none"
                                />
                            </div>

                            <Button
                                type="submit"
                                variant="primary"
                                size="lg"
                                className="w-full flex items-center justify-center gap-2"
                            >
                                <Send size={18} />
                                Kirim Pesan
                            </Button>
                        </form>
                    </motion.div>

                    {/* Contact Information */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h2 className="text-3xl font-bold mb-8">Cara Lain untuk Terhubung</h2>

                        {contactInfo.map((info, i) => (
                            <Card key={i} delay={i * 0.1} className="flex items-start gap-4">
                                <div className="p-3 bg-brand-cream rounded-xl text-brand-terracotta flex-shrink-0">
                                    {info.icon}
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg mb-1">{info.title}</h3>
                                    <a
                                        href={info.link}
                                        className="text-brand-terracotta hover:opacity-80 transition-opacity"
                                    >
                                        {info.value}
                                    </a>
                                </div>
                            </Card>
                        ))}

                        {/* Business Hours */}
                        <Card delay={0.3} className="">
                            <h3 className="font-bold text-lg mb-3">Business Hours</h3>
                            <div className="space-y-2 text-sm opacity-70">
                                <p>Senin - Jumat: 9:00 - 17:00 WIB</p>
                                <p>Sabtu: 10:00 - 16:00 PM WIB</p>
                                <p>Minggu: Tutup</p>
                            </div>
                        </Card>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Contact;
