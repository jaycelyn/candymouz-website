import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import RootLayout from "./layout/RootLayout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Blog from "./pages/Blog";
import Article from "./pages/Article"; // ✅ TAMBAH INI
import OurStory from "./pages/OurStory";
import Community from "./pages/Community";
import Contact from "./pages/Contact";

export default function App() {
  return (
    <Router>
      <RootLayout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/shop" element={<Shop />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:slug" element={<Article />} /> {/* ✅ INI KUNCINYA */}
          <Route path="/our-story" element={<OurStory />} />
          <Route path="/community" element={<Community />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </RootLayout>
    </Router>
  );
}