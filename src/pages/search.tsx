import { useLocation } from "react-router-dom";

const SearchPage = () => {
    const location = useLocation();

    const query = new URLSearchParams(location.search).get("q") || "";

    const mockProducts = [
        {
            name: "Candymouz Original Ginger Candy",
            desc: "relief cramps + mood booster 🍬",
        },
        {
            name: "Herbal Sweet Bite",
            desc: "manis tapi bantu redain nyeri",
        },
        {
            name: "Dark Molasses Candy",
            desc: "iron-rich herbal candy vibes",
        },
    ];

    const filtered = mockProducts.filter((item) =>
        item.name.toLowerCase().includes(query.toLowerCase())
    );

    return (
        <div className="px-8 md:px-16 py-10">

            <h1 className="text-2xl font-bold text-brand-brown">
                Search results for:{" "}
                <span className="text-brand-terracotta">
                    {query || "..."}
                </span>
            </h1>

            <p className="mt-2 text-sm opacity-70">
                sweet results incoming 🍬
            </p>

            {/* EMPTY */}
            {query && filtered.length === 0 && (
                <div className="mt-10 text-gray-400">
                    no candy found 😭
                </div>
            )}

            {/* RESULTS */}
            <div className="grid md:grid-cols-3 gap-6 mt-8">
                {filtered.map((item, i) => (
                    <div
                        key={i}
                        className="p-5 rounded-2xl border shadow-sm bg-white hover:shadow-md transition"
                    >
                        <h2 className="font-semibold text-brand-brown">
                            {item.name}
                        </h2>
                        <p className="text-sm opacity-70 mt-2">
                            {item.desc}
                        </p>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default SearchPage;