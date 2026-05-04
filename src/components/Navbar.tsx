import { Search, Menu, X, Droplets } from "lucide-react";
import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [query, setQuery] = useState("");

    const location = useLocation();
    const navigate = useNavigate();

    const navItems = [
        { label: "Shop", path: "/shop" },
        { label: "Our Story", path: "/our-story" },
        { label: "Blog", path: "/blog" },
        { label: "Community", path: "/community" },
        { label: "Contact", path: "/contact" },
    ];

    const mockSuggestions = [
        "ginger candy",
        "cramps relief candy",
        "candymouz original",
        "herbal candy",
        "sweet pain relief",
    ];

    const filteredSuggestions = mockSuggestions.filter((item) =>
        item.toLowerCase().includes(query.toLowerCase())
    );

    const isActive = (path: string) => location.pathname === path;

    const goToSearch = (value: string) => {
        if (!value.trim()) return;

        navigate(`/search?q=${encodeURIComponent(value)}`);
        setIsSearchOpen(false);
        setQuery("");
    };

    return (
        <nav className="flex items-center justify-between px-8 py-6 md:px-16 relative">

            {/* LOGO */}
            <Link to="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
                <div className="w-10 h-10 bg-brand-ginger rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-sm">
                    <Droplets size={24} />
                </div>
                <span className="text-2xl font-bold text-brand-brown">
                    Candymouz
                </span>
            </Link>

            {/* DESKTOP MENU */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium">
                {navItems.map((item) => (
                    <Link
                        key={item.path}
                        to={item.path}
                        className={`transition ${
                            isActive(item.path)
                                ? "text-brand-terracotta font-semibold"
                                : "text-brand-brown opacity-80 hover:text-brand-terracotta"
                        }`}
                    >
                        {item.label}
                    </Link>
                ))}
            </div>

            {/* ACTIONS */}
            <div className="hidden md:flex items-center gap-4 relative">

                {/* SEARCH */}
                <div className="relative">
                    {isSearchOpen ? (
                        <div>
                            <input
                                value={query}
                                onChange={(e) => setQuery(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === "Enter") {
                                        goToSearch(query);
                                    }
                                }}
                                autoFocus
                                placeholder="Search Candymouz..."
                                className="px-4 py-2 border rounded-full text-sm outline-none w-64 shadow-sm"
                            />

                            <button
                                onClick={() => {
                                    setIsSearchOpen(false);
                                    setQuery("");
                                }}
                                className="ml-2 text-sm text-gray-500"
                            >
                                ✕
                            </button>

                            {/* DROPDOWN */}
                            {query && (
                                <div className="absolute top-12 left-0 w-full bg-white border shadow-lg rounded-xl overflow-hidden z-50">
                                    {filteredSuggestions.length > 0 ? (
                                        filteredSuggestions.map((item, i) => (
                                            <div
                                                key={i}
                                                onClick={() => goToSearch(item)}
                                                className="px-4 py-2 text-sm hover:bg-black/5 cursor-pointer"
                                            >
                                                🔍 {item}
                                            </div>
                                        ))
                                    ) : (
                                        <div className="px-4 py-2 text-sm text-gray-400">
                                            no results 😭
                                        </div>
                                    )}
                                </div>
                            )}
                        </div>
                    ) : (
                        <button
                            onClick={() => setIsSearchOpen(true)}
                            className="p-2 hover:bg-black/5 rounded-full"
                        >
                            <Search size={22} />
                        </button>
                    )}
                </div>

                {/* JOIN BUTTON */}
                <Link to="/community">
                    <button className="bg-brand-terracotta text-white px-5 py-2 rounded-full text-sm font-semibold hover:scale-105 transition">
                        Join Community ✨
                    </button>
                </Link>
            </div>

            {/* MOBILE MENU BTN */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="md:hidden p-2"
            >
                {isOpen ? <X /> : <Menu />}
            </button>

            {/* MOBILE MENU */}
            {isOpen && (
                <div className="absolute top-24 left-0 right-0 bg-white shadow-lg md:hidden z-50 border-b">
                    <div className="flex flex-col px-8 py-4 gap-4">

                        {navItems.map((item) => (
                            <Link
                                key={item.path}
                                to={item.path}
                                onClick={() => setIsOpen(false)}
                                className="text-sm"
                            >
                                {item.label}
                            </Link>
                        ))}

                        <Link to="/community" onClick={() => setIsOpen(false)}>
                            <button className="bg-brand-terracotta text-white px-5 py-2 rounded-full text-sm w-full">
                                Join Community ✨
                            </button>
                        </Link>

                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;