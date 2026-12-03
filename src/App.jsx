import { useState, useEffect, useRef } from 'react';

const projectsData = [
  {
    id: 1,
    title: 'TeenToon',
    category: 'Mobile',
    description: 'Aplikasi baca komik digital yang menggabungkan cerita komik bergenre populer dengan unsur rohani, memiliki fitur rekomendasi komik, search komik, komunitas, backsound untuk menciptakan suasana membaca lebih menyenangkan.',
    tech: ['Kotlin', 'Firebase Authentication', 'Firebase Real-time Database', 'Firebase Firestore'],
    images: [
      '/teentoon1.jpeg',
      '/teentoon2.jpeg',
      '/teentoon3.jpeg',
    ],
    link: 'https://play.google.com/store/apps/details?id=com.spiritofhope.teentoon',
  },
  {
    id: 2,
    title: 'Model Klasifikasi Kemiripan Komik',
    category: 'ML',
    description: 'Sistem rekomendasi komik yang berupa model klasifikasi kemiripan cerita komik menggunakan Jaccard Similarity dan Logistic Regression.',
    tech: ['Python', 'Scikit-Learn', 'FastAPI'],
    images: [
      '/imgporto1.jpeg',
      '/imgporto2.jpeg',
    ],
    link: 'https://huggingface.co/spaces/Vrenzzy/TeenToon/tree/main',
  },
];

function Image({ images, title }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (isPaused || images.length <= 1) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev === images.length - 1 ? 0 : prev + 1));
    }, 2300);

    return () => clearInterval(timer);
  }, [isPaused, images.length]);

  return (
    <div
      className="relative mb-6 select-none"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Tombol Panah Kiri */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={prevSlide}
          aria-label="Sebelumnya"
          className="flex items-center justify-center absolute left-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-slate-950/80 border border-slate-700 text-slate-200 hover:text-sky-400 hover:border-sky-400 transition cursor-pointer"
        >
          ←
        </button>
      )}

      {/* Viewport Galeri */}
      <div className="overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
        <div
          className="flex  transition-transform duration-500 ease-out"
          style={{
            // Menggeser track berdasarkan urutan gambar (lebar kartu 288px + gap 16px = 304px)
            transform: `translateX(-${currentIndex * 100}%)`,
          }}
        >
          {images.map((imgSrc, index) => (
            <div
              key={index}
              className="w-full shrink-0 flex items-center justify-center p-4"
            >
              <img
                src={imgSrc}
                alt={`${title} preview ${index + 1}`}
                className="w-full h-96 md:h-[460px] object-contain"
              />
            </div>
          ))}
        </div>
      </div>

      {/* Tombol Panah Kanan */}
      {images.length > 1 && (
        <button
          type="button"
          onClick={nextSlide}
          aria-label="Berikutnya"
          className="flex items-center justify-center absolute right-2 top-1/2 -translate-y-1/2 z-10 w-9 h-9 rounded-full bg-slate-950/80 border border-slate-700 text-slate-200 hover:text-sky-400 hover:border-sky-400 transition cursor-pointer"
        >
          →
        </button>
      )}

      {/* Indikator Titik (Dots) */}
      {images.length > 1 && (
        <div className="flex justify-center gap-2 mt-3">
          {images.map((_, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setCurrentIndex(idx)}
              aria-label={`Gambar ${idx + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                currentIndex === idx
                  ? 'w-6 bg-yellow-400'
                  : 'w-2 bg-slate-700 hover:bg-slate-500'
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState('Semua');
  const categories = ['Semua', 'Mobile', 'ML'];

  const filteredProjects =
    selectedCategory === 'Semua'
      ? projectsData
      : projectsData.filter((item) => item.category === selectedCategory);

  return (
    <div className="min-h-screen bg-linear-to-b from-slate-900 via-violet-300 to-slate-950 text-slate-100 font-sans selection:bg-sky-500 selection:text-slate-950 relative overflow-clip">
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none opacity-20 grid grid-cols-3 md:grid-cols-6 gap-5 p-12 place-items-center rotate-12"
      >
        {Array.from({ length: 36 }).map((_, i) => (
          <img
            key={i}
            src="/laptop-icon.png"
            alt=""
            className="w-16 h-16 object-contain rotate-23"
          />
        ))}
      </div>
      <nav className="sticky top-0 z-10 bg-mist-450/80 backdrop-blur border-b border-slate-800">
        <div className="max-w-5xl mx-auto px-6 py-4 flex justify-between items-center">
          <a href="#" className="text-xl font-bold tracking-tight text-sky-400">
            Portofolio.
          </a>
          <div className="space-x-6 text-sm text-slate-300">
            <a href="#tentang" className="hover:text-sky-600 transition">Tentang Saya</a>
            <a href="#proyek" className="hover:text-sky-600 transition">Proyek</a>
            <a href="#kontak" className="hover:text-sky-600 transition">Kontak</a>
          </div>
        </div>
      </nav>

      
      <section id="tentang" className="max-w-5xl mx-auto px-6 py-24 flex flex-col-reverse md:flex-row items-center justify-between gap-10">
        <div className="flex-1 text-center md:text-left">
        <h2 className="text-2xl md:text-3xl font-bold">Tentang Saya</h2>
        <p className="text-sky-400 font-medium mb-1">Halo, perkenalkan saya</p>
        <p className="text-lime-200 font-medium mb-2">Richie Theodore</p>
        <p className="text-slate-400 max-w-2xl text-lg leading-relaxed mb-8">
          Lulusan Sistem Informasi yang berfokus pada pengembangan aplikasi mobile, backend API, pengembangan website, serta memiliki ketertarikan pada pengembangan game.
        </p>
        <div className="flex flex-wrap gap-4">
          <a
            href="#proyek"
            className="bg-sky-500 hover:bg-sky-400 text-slate-950 font-semibold px-6 py-3 rounded-lg transition"
          >
            Lihat Proyek
          </a>
          <a
            href="#kontak"
            className="border border-slate-700 hover:border-slate-500 text-slate-200 font-medium px-6 py-3 rounded-lg transition"
          >
            Hubungi Saya
          </a>
        </div>
        </div>
        <div className="shrink-0">
          <div className="relative w-36 h-36 md:w-48 md:h-48 rounded-full p-1 bg-gradient-to-tr from-lime-400 via-indigo-500 to-yellow-600 shadow-xl shadow-sky-500/10">
            <img
              src="/fotoprofil.jpeg"
              alt="Richie Theodore"
              className="w-full h-full object-cover object-top rounded-full border-4 border-slate-950"
            />
          </div>
        </div>
      </section>

      {/* Proyek Section */}
      <section id="proyek" className="max-w-5xl mx-auto px-6 py-16 border-t border-slate-900">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-10">
          <h2 className="text-2xl md:text-3xl font-bold">Proyek Saya</h2>
          
          {/* Filter Kategori */}
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-sm font-medium transition cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-sky-500 text-slate-950'
                    : 'bg-slate-900 text-slate-400 hover:text-white border border-slate-800'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Grid Kartu Proyek */}
        <div className="flex flex-col space-y-10 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              className="bg-slate-900/60 border border-slate-800 hover:border-sky-500/50 rounded-xl p-6 flex flex-col justify-between transition"
            >
              <div>
                <span className="text-xs font-semibold text-sky-400 uppercase tracking-wider">
                  {project.category}
                </span>
                <h3 className="text-lg font-bold mt-2 mb-2">{project.title}</h3>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                  {project.description}
                </p>
              </div>

              <Image images={project.images} title={project.title} />

              <div>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((t) => (
                    <span
                      key={t}
                      className="text-xs bg-slate-800 text-slate-300 px-2.5 py-1 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <a
                  href={project.link}
                  className="text-sm font-medium text-sky-400 hover:underline"
                >
                  Lihat Detail →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Kontak / Footer */}
      <footer id="kontak" className="max-w-5xl mx-auto px-6 py-16 border-t border-slate-900 text-center">
        <h2 className="text-2xl font-bold mb-3">Contact Me</h2>
        <div className="flex justify-center gap-6 text-sm font-medium text-sky-400">
          <a href="richietheodore1221@gmail.com" className="hover:underline">Email</a>
          <a href="https://github.com/Vrenzy092" target="_blank" rel="noreferrer" className="hover:underline">GitHub</a>
          <a href="https://www.linkedin.com/in/richie-theodore-b86281286" target="_blank" rel="noreferrer" className="hover:underline">LinkedIn</a>
        </div>
      </footer>
    </div>
  );
}