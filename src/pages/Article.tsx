import { useParams } from "react-router-dom";

const articles: any = {
  "candymouz-intro": {
    title: "Candymouz: Cara Simpel Hadapi Nyeri Haid",
    content: `Nyeri haid sering banget datang tanpa aba-aba dan bikin aktivitas jadi terganggu.

Banyak dari kita akhirnya bergantung pada obat pereda nyeri, padahal ada cara lain yang lebih alami dan tetap efektif.

Candymouz hadir sebagai solusi praktis yang bisa bantu kamu tetap nyaman menjalani hari, bahkan saat siklus sedang datang.

Dengan kombinasi bahan alami seperti jahe merah dan blackstrap molasses, Candymouz dirancang untuk membantu meredakan kram sekaligus mendukung kebutuhan nutrisi tubuh.

Yang bikin beda, Candymouz bukan cuma fokus mengurangi rasa sakit, tapi juga membantu kamu tetap merasa lebih nyaman sepanjang hari.

Kalau kamu lagi cari solusi yang simpel, alami, dan tetap enak dinikmati, Candymouz bisa jadi pilihan yang tepat.`
  },

  "ginger-molasses": {
    title: "Kenapa Jahe Merah & Blackstrap Molasses?",
    content: `Kami memilih bahan bukan cuma karena tradisi, tapi juga karena manfaatnya.

Jahe merah sudah lama dikenal membantu meredakan nyeri, terutama karena sifat alaminya yang dapat membantu mengurangi peradangan di tubuh.

Di sisi lain, blackstrap molasses kaya akan zat besi dan mineral penting yang dibutuhkan tubuh, terutama saat menstruasi.

Saat haid, tubuh cenderung kehilangan zat besi, yang bisa bikin kamu merasa lemas atau kurang energi.

Dengan menggabungkan keduanya, Candymouz tidak hanya membantu meredakan kram, tapi juga mendukung kondisi tubuh secara keseluruhan.

Perpaduan tradisi dan sains ini yang jadi dasar kenapa kami memilih bahan-bahan tersebut.`
  },

  "nutrition-tips": {
    title: "Tips Nutrisi Biar Tetap Fit Saat Menstruasi",
    content: `Saat menstruasi, tubuh kamu butuh perhatian ekstra.

Beberapa hal sederhana ini bisa bantu kamu tetap fit:

- Konsumsi makanan kaya zat besi seperti bayam atau kacang-kacangan
- Minum air hangat untuk bantu tubuh lebih rileks
- Kurangi kafein berlebih karena bisa memperparah kram
- Jangan lupa makan teratur walaupun lagi nggak nafsu makan

Hal-hal kecil ini mungkin terlihat sepele, tapi bisa bikin perbedaan besar dalam kenyamanan kamu selama siklus.

Dan kalau mau lebih praktis, kamu juga bisa pilih solusi yang mudah dikonsumsi kapan saja.`
  },

  "understanding-cycle": {
    title: "Cara Memahami Siklus Menstruasimu",
    content: `Setiap orang punya siklus menstruasi yang unik.

Secara umum, siklus terdiri dari beberapa fase yang memengaruhi kondisi tubuh dan mood kamu.

Ada fase di mana kamu merasa lebih berenergi, dan ada juga fase di mana tubuh butuh istirahat lebih.

Memahami pola ini bisa membantu kamu menyesuaikan aktivitas sehari-hari dengan kondisi tubuhmu.

Dengan begitu, kamu nggak perlu memaksakan diri saat tubuh sebenarnya butuh istirahat.

Mulai dari mengenali perubahan kecil, kamu bisa jadi lebih paham dan lebih nyaman menjalani setiap fase siklusmu.`
  }
};

const Article = () => {
  const { slug } = useParams();
  const article = articles[slug as string];

  if (!article) return <div style={{ padding: "40px" }}>Artikel tidak ditemukan</div>;

  return (
    <div style={{ padding: "40px", maxWidth: "700px", margin: "0 auto" }}>
      <h1 style={{ fontSize: "28px", fontWeight: "bold", marginBottom: "20px" }}>
        {article.title}
      </h1>

      <p style={{ lineHeight: "1.7", whiteSpace: "pre-line", opacity: 0.8 }}>
        {article.content}
      </p>
    </div>
  );
};

export default Article;