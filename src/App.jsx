
import { useState } from "react";
import "./App.css";

const traditions = [
  {
    id: 1,
    name: "Sedekah Laut",
    location: "Cilacap dan daerah pesisir",
    category: "Tradisi Adat",
    image:
      "/public/images/Sedekah laut.jpg",
    description:
      "Sedekah Laut merupakan tradisi masyarakat nelayan sebagai ungkapan rasa syukur atas hasil laut dan rezeki yang diberikan Tuhan.",
    history:
      "Tradisi Sedekah Laut telah diwariskan secara turun-temurun oleh masyarakat pesisir Jawa Tengah. Tradisi ini menjadi bagian dari kehidupan masyarakat nelayan yang memiliki hubungan erat dengan laut sebagai sumber penghidupan.",
    process: [
      "Masyarakat mempersiapkan perlengkapan dan hasil bumi untuk upacara.",
      "Diadakan doa bersama sebagai bentuk rasa syukur.",
      "Masyarakat melakukan kirab atau arak-arakan menuju lokasi pelaksanaan.",
      "Prosesi pelarungan sesaji ke laut dilakukan sesuai adat setempat.",
      "Acara dilanjutkan dengan pertunjukan kesenian dan kegiatan masyarakat."
    ],
    meaning:
      "Mengajarkan rasa syukur, kebersamaan, penghormatan terhadap alam, serta harapan agar para nelayan memperoleh keselamatan dan rezeki."
  },
  {
    id: 2,
    name: "Sekaten",
    location: "Surakarta",
    category: "Tradisi Keagamaan",
    image:
      "/public/images/Sekaten_ Jawa_.jpg",
    description:
      "Sekaten merupakan tradisi untuk memperingati kelahiran Nabi Muhammad SAW yang berkembang di lingkungan Keraton Surakarta.",
    history:
      "Sekaten memiliki kaitan dengan sejarah penyebaran Islam di tanah Jawa dan tradisi kerajaan Mataram Islam.",
    process: [
      "Penyelenggaraan gamelan Sekaten.",
      "Masyarakat mengunjungi kawasan perayaan.",
      "Diselenggarakan rangkaian kegiatan keagamaan.",
      "Puncaknya dilaksanakan Grebeg Maulud."
    ],
    meaning:
      "Menjadi sarana syiar Islam sekaligus melestarikan kebudayaan Jawa."
  },
  {
    id: 3,
    name: "Dugderan",
    location: "Kota Semarang",
    category: "Tradisi Masyarakat",
    image:
      "/public/images/Dugderan.jpg",
    description:
      "Dugderan merupakan tradisi khas Semarang untuk menyambut datangnya bulan suci Ramadan.",
    history:
      "Tradisi Dugderan dimulai pada tahun 1881 pada masa pemerintahan Bupati Semarang Raden Mas Tumenggung Aryo Purboningrat.",
    process: [
      "Penyelenggaraan pasar rakyat.",
      "Kirab budaya dan arak-arakan.",
      "Penampilan Warak Ngendog sebagai ikon Dugderan.",
      "Pengumuman awal bulan Ramadan."
    ],
    meaning:
      "Menggambarkan kebersamaan masyarakat dan kegembiraan dalam menyambut bulan Ramadan."
  },
  {
    id: 4,
    name: "Sadranan",
    location: "Boyolali dan sekitarnya",
    category: "Tradisi Adat",
    image:
      "/public/images/Sadranan.jpg",
    description:
      "Sadranan atau Nyadran merupakan tradisi untuk mendoakan leluhur dan menjaga hubungan kekeluargaan.",
    history:
      "Sadranan berkembang sebagai tradisi masyarakat Jawa yang memadukan kebiasaan ziarah, doa, dan kebersamaan.",
    process: [
      "Membersihkan makam leluhur.",
      "Melakukan ziarah dan doa bersama.",
      "Membawa makanan untuk dibagikan.",
      "Mengadakan makan bersama."
    ],
    meaning:
      "Mengajarkan rasa hormat kepada leluhur, kepedulian, dan mempererat silaturahmi."
  }
];

const gallery = [
  {
    title: "Keindahan Pesisir",
    image:
      "/public/images/Keindahan pesisir.jpg"
  },
  {
    title: "Warisan Budaya",
    image:
      "/public/images/Warisan budaya.jpg"
  },
  {
    title: "Kehidupan Masyarakat",
    image:
      "/public/images/Kehidupan masyarakat.jpg"
  }
];

function App() {
  const [selectedTradition, setSelectedTradition] = useState(null);
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="website">

      {/* NAVBAR */}
      <header className="navbar">
        <a href="#home" className="logo" onClick={closeMenu}>
          JELAJAH<span>JATENG.</span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Buka menu navigasi"
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <nav className={menuOpen ? "nav-links active" : "nav-links"}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>Tentang</a>
          <a href="#tradisi" onClick={closeMenu}>Tradisi</a>
          <a href="#galeri" onClick={closeMenu}>Galeri</a>
          <a href="#kontak" onClick={closeMenu}>Kontak</a>
        </nav>

        <a href="#tradisi" className="nav-button">
          Jelajahi Budaya ↗
        </a>
      </header>

      <main>

        {/* HERO */}
        <section className="hero" id="home">
          <div className="hero-overlay"></div>

          <div className="hero-content">
            <span className="eyebrow">
              ✦ WARISAN BUDAYA NUSANTARA
            </span>

            <h1>
              Mengenal Tradisi,
              <br />
              Menjaga <span>Warisan.</span>
            </h1>

            <p>
              Menjelajahi keindahan tradisi dan kekayaan budaya
              Jawa Tengah yang diwariskan dari generasi ke generasi.
            </p>

            <div className="hero-actions">
              <a href="#tradisi" className="btn-primary">
                Jelajahi Tradisi <span>↗</span>
              </a>

              <a href="#about" className="btn-outline">
                Pelajari Lebih Lanjut
              </a>
            </div>
          </div>

          <div className="hero-bottom">
            <span>JAWA TENGAH, INDONESIA</span>
            <span>01 — 04 / CULTURAL HERITAGE</span>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="intro section-padding" id="about">
          <div className="intro-label">
            <span className="section-number">01 / TENTANG</span>
            <span className="small-line"></span>
          </div>

          <div className="intro-content">
            <div>
              <span className="eyebrow dark">
                PESONA BUDAYA JAWA TENGAH
              </span>

              <h2>
                Lebih dari sekadar tradisi,
                <span> ada cerita di dalamnya.</span>
              </h2>
            </div>

            <div className="intro-description">
              <p>
                Jawa Tengah merupakan salah satu provinsi di Indonesia
                yang memiliki kekayaan budaya dan tradisi yang beragam.
                Setiap tradisi menyimpan sejarah, nilai kehidupan,
                serta kearifan lokal yang menjadi identitas masyarakatnya.
              </p>

              <p>
                Melalui website ini, mari mengenal lebih dekat berbagai
                tradisi Jawa Tengah dan memahami makna yang terkandung
                di dalamnya.
              </p>

              <a href="#tradisi" className="text-link">
                Temukan Tradisinya <span>→</span>
              </a>
            </div>
          </div>
        </section>

        {/* STATS */}
        <section className="stats">
          <div className="stat-item">
            <h3>35</h3>
            <p>Kabupaten & Kota</p>
          </div>
          <div className="stat-item">
            <h3>01</h3>
            <p>Warisan Budaya</p>
          </div>
          <div className="stat-item">
            <h3>∞</h3>
            <p>Cerita Tradisi</p>
          </div>
        </section>

        {/* TRADITIONS */}
        <section className="traditions section-padding" id="tradisi">
          <div className="section-heading">
            <div>
              <span className="eyebrow dark">
                MENGENAL BUDAYA LOKAL
              </span>
              <h2>Tradisi <span>Jawa Tengah.</span></h2>
              <p>
                Kenali berbagai tradisi yang menjadi bagian
                dari kehidupan masyarakat Jawa Tengah.
              </p>
            </div>

            <span className="section-number">02 / TRADISI</span>
          </div>

          <div className="tradition-grid">
            {traditions.map((item) => (
              <article className="tradition-card" key={item.id}>
                <div className="card-image">
                  <img src={item.image} alt={item.name} />
                  <span className="card-category">{item.category}</span>
                </div>

                <div className="card-content">
                  <span className="card-location">
                    📍 {item.location}
                  </span>

                  <h3>{item.name}</h3>

                  <p>{item.description}</p>

                  <button
                    className="card-link"
                    onClick={() => setSelectedTradition(item)}
                  >
                    Baca Selengkapnya <span>↗</span>
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* FEATURED TRADITION */}
        <section className="featured">
          <div className="featured-image">
            <img
              src="/public/images/Sedekah laut.jpg"
              alt="Pemandangan laut"
            />
          </div>

          <div className="featured-content">
            <span className="eyebrow">
              ✦ TRADISI PILIHAN
            </span>

            <h2>
              Sedekah Laut:
              <br />
              Ungkapan Syukur
              <br />
              dari Pesisir.
            </h2>

            <p>
              Sebuah tradisi turun-temurun masyarakat nelayan
              sebagai bentuk rasa syukur atas hasil laut,
              sekaligus harapan akan keselamatan dan keberkahan.
            </p>

            <button
              className="btn-primary"
              onClick={() => setSelectedTradition(traditions[0])}
            >
              Pelajari Tradisi <span>↗</span>
            </button>
          </div>
        </section>

        {/* VALUES */}
        <section className="values section-padding">
          <div className="section-heading">
            <div>
              <span className="eyebrow dark">FILOSOFI BUDAYA</span>
              <h2>Nilai di Balik <span>Tradisi.</span></h2>
            </div>
            <span className="section-number">03 / NILAI BUDAYA</span>
          </div>

          <div className="value-grid">
            <div className="value-item">
              <span>01</span>
              <div className="value-icon">🤝</div>
              <h3>Gotong Royong</h3>
              <p>
                Mengajarkan pentingnya kerja sama dan kebersamaan
                dalam kehidupan masyarakat.
              </p>
            </div>

            <div className="value-item">
              <span>02</span>
              <div className="value-icon">🙏</div>
              <h3>Rasa Syukur</h3>
              <p>
                Mengingatkan manusia untuk selalu bersyukur
                atas segala anugerah kehidupan.
              </p>
            </div>

            <div className="value-item">
              <span>03</span>
              <div className="value-icon">🌿</div>
              <h3>Kearifan Lokal</h3>
              <p>
                Mengajarkan penghormatan terhadap alam
                dan lingkungan sekitar.
              </p>
            </div>

            <div className="value-item">
              <span>04</span>
              <div className="value-icon">🏛️</div>
              <h3>Warisan Budaya</h3>
              <p>
                Menjaga identitas dan peninggalan budaya
                agar tetap hidup lintas generasi.
              </p>
            </div>
          </div>
        </section>

        {/* GALLERY */}
        <section className="gallery section-padding" id="galeri">
          <div className="section-heading">
            <div>
              <span className="eyebrow dark">JEJAK KEBUDAYAAN</span>
              <h2>Galeri <span>Budaya.</span></h2>
              <p>Melihat keindahan dalam setiap cerita budaya.</p>
            </div>

            <span className="section-number">04 / GALERI</span>
          </div>

          <div className="gallery-grid">
            {gallery.map((item, index) => (
              <div className="gallery-item" key={index}>
                <img src={item.image} alt={item.title} />
                <div className="gallery-caption">
                  <span>0{index + 1}</span>
                  <h3>{item.title}</h3>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="cta" id="kontak">
          <span className="eyebrow">JAGA WARISAN KITA</span>
          <h2>
            Budaya adalah cerita.
            <br />
            <span>Kitalah penerusnya.</span>
          </h2>
          <p>
            Mari bersama mengenal, menghargai, dan melestarikan
            kekayaan tradisi Indonesia.
          </p>
          <a href="#home" className="btn-light">
            Kembali ke Atas ↑
          </a>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          JELAJAH<span>JATENG.</span>
        </a>

        <p>
          @yz_nsrullah
        </p>

        <span>yaziz0209@gmail.com</span>
      </footer>

      {/* DETAIL MODAL */}
      {selectedTradition && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedTradition(null)}
        >
          <div
            className="modal-content"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="modal-close"
              onClick={() => setSelectedTradition(null)}
              aria-label="Tutup detail"
            >
              ✕
            </button>

            <img
              className="modal-image"
              src={selectedTradition.image}
              alt={selectedTradition.name}
            />

            <div className="modal-body">
              <span className="eyebrow dark">
                {selectedTradition.category}
              </span>

              <h2>{selectedTradition.name}</h2>

              <p className="card-location">
                📍 {selectedTradition.location}
              </p>

              <h3>Pengertian</h3>
              <p>{selectedTradition.description}</p>

              <h3>Sejarah</h3>
              <p>{selectedTradition.history}</p>

              <h3>Proses Pelaksanaan</h3>
              <ol>
                {selectedTradition.process.map((step, index) => (
                  <li key={index}>{step}</li>
                ))}
              </ol>

              <h3>Makna dan Nilai Budaya</h3>
              <p>{selectedTradition.meaning}</p>

              <button
                className="btn-primary modal-button"
                onClick={() => setSelectedTradition(null)}
              >
                Tutup Detail
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}

export default App;
