import { useState, useEffect, useRef } from "react";
import logo from "./assets/logo.jpg";
import { menuItems } from "./data/menuData";

const CATEGORIES = [
  { key: "All",        label: { en: "All",         am: "ሁሉም" },      icon: "🍽" },
  { key: "Breakfast",  label: { en: "Breakfast",   am: "ቁርስ" },      icon: "🍳" },
  { key: "Hot Drinks", label: { en: "Hot Drinks",  am: "ትኩስ መጠጥ" }, icon: "☕" },
  { key: "Cold Drinks",label: { en: "Cold Drinks", am: "ቀዝቃዛ" },     icon: "🧊" },
  { key: "Juices",     label: { en: "Juices",      am: "ጁስ" },        icon: "🍹" },
  { key: "Burgers",    label: { en: "Burgers",     am: "በርገር" },      icon: "🍔" },
  { key: "Pizza",      label: { en: "Pizza",       am: "ፒዛ" },        icon: "🍕" },
  { key: "Lunch",      label: { en: "Lunch",       am: "ምሳ" },        icon: "🍲" },
  { key: "Desserts",   label: { en: "Desserts",    am: "ጣፋጭ" },      icon: "🍰" },
];

function App() {
  const [searchTerm, setSearchTerm]         = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedItem, setSelectedItem]     = useState(null);
  const [darkMode, setDarkMode]             = useState(false);
  const [language, setLanguage]             = useState("en");
  const [showSuggestions, setShowSuggestions] = useState(false);
  const menuRef = useRef(null);
  const searchRef = useRef(null);

  // auto-clear selected card
  useEffect(() => {
    if (!selectedItem) return;
    const t = setTimeout(() => setSelectedItem(null), 2800);
    return () => clearTimeout(t);
  }, [selectedItem]);

  // close suggestions on outside click
  useEffect(() => {
    const handler = (e) => {
      if (searchRef.current && !searchRef.current.contains(e.target))
        setShowSuggestions(false);
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, []);

  const scrollToMenu = () =>
    menuRef.current?.scrollIntoView({ behavior: "smooth" });

  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    setSearchTerm("");
    setTimeout(scrollToMenu, 80);
  };

  const handleSuggestionClick = (item) => {
    setSelectedItem(item.id);
    setSearchTerm(item.name[language]);
    setShowSuggestions(false);
    setTimeout(scrollToMenu, 80);
  };

  const filtered = menuItems.filter((item) => {
    const matchSearch = item.name[language]
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchCat =
      selectedCategory === "All" || item.category === selectedCategory;
    return matchSearch && matchCat;
  });

  const suggestions = searchTerm
    ? menuItems
        .filter((i) =>
          i.name[language].toLowerCase().includes(searchTerm.toLowerCase())
        )
        .slice(0, 5)
    : [];

  const t = (en, am) => (language === "en" ? en : am);

  return (
    <div className={darkMode ? "app dark" : "app"}>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-bg" />
        <div className="hero-grain" />

        {/* top bar */}
        <div className="hero-top-bar">
          <div className="lang-pills">
            <button
              className={`lang-pill ${language === "en" ? "active" : ""}`}
              onClick={() => setLanguage("en")}
            >🇺🇸 EN</button>
            <button
              className={`lang-pill ${language === "am" ? "active" : ""}`}
              onClick={() => setLanguage("am")}
            >🇪🇹 አማ</button>
          </div>
          <button className="dark-toggle" onClick={() => setDarkMode(!darkMode)}
            aria-label="Toggle dark mode">
            {darkMode ? "☀️" : "🌙"}
          </button>
        </div>

        {/* logo */}
        <div className="logo-wrap fade-up fade-up-1">
          <div className="logo-ring" />
          <div className="logo-inner">
            <img src={logo} alt="Betul Cafe" />
          </div>
        </div>

        <div className="hero-badge fade-up fade-up-2">
          <span className="hero-badge-dot" />
          {t("Now Open", "አሁን ክፍት ነን")}
        </div>

        <h1 className="fade-up fade-up-3">
          {t(<><em>Betul</em> Cafe</>, <><em>በቱል</em> ካፌ</>)}
        </h1>

        <p className="hero-tagline fade-up fade-up-3">
          {t("Fresh Taste • Premium Experience", "ትኩስ ጣዕም • ምርጥ አገልግሎት")}
        </p>

        <div className="hero-divider fade-up fade-up-4">
          <span className="hero-divider-line" />
          <span className="hero-divider-icon">✦</span>
          <span className="hero-divider-line" />
        </div>

        <div className="hero-info fade-up fade-up-4">
          <div className="hero-info-item">
            <span className="hero-info-icon">📍</span>
            Wollo Kombolcha
          </div>
          <div className="hero-info-item">
            <span className="hero-info-icon">📞</span>
            0991642887
          </div>
        </div>

        <div className="hero-actions fade-up fade-up-5">
          <button className="btn-primary" onClick={scrollToMenu}>
            {t("Browse Menu", "ሜኑ ይመልከቱ")} →
          </button>
          <a href="tel:0991642887" className="btn-ghost">
            {t("📞 Call Now", "📞 ደውሉ")}
          </a>
        </div>

        <div className="hero-scroll-hint">
          <span>↓</span>
          {t("scroll", "ወደ ታች")}
        </div>
      </section>

      {/* ── CATEGORIES + SEARCH ── */}
      <section className="categories-section">
        <div className="section-header">
          <span className="section-label">
            {t("Our Menu", "ሜኑ")}
          </span>
          <h2 className="section-title">
            {t("What would you like?", "ምን ይፈልጋሉ?")}
          </h2>
        </div>

        {/* search */}
        <div className="search-wrap" ref={searchRef}>
          <span className="search-icon">🔍</span>
          <input
            type="text"
            className="search-input"
            placeholder={t("Search the menu…", "ሜኑ ይፈልጉ…")}
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setShowSuggestions(true);
            }}
            onFocus={() => setShowSuggestions(true)}
          />
          {showSuggestions && suggestions.length > 0 && (
            <div className="search-suggestions">
              {suggestions.map((item) => (
                <div
                  key={item.id}
                  className="suggestion-item"
                  onMouseDown={() => handleSuggestionClick(item)}
                >
                  {item.name[language]}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* category chips */}
        <div className="cat-scroll">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.key}
              className={`cat-chip ${selectedCategory === cat.key ? "active" : ""}`}
              onClick={() => handleCategoryClick(cat.key)}
            >
              {cat.icon} {cat.label[language]}
            </button>
          ))}
        </div>
      </section>

      {/* ── MENU GRID ── */}
      <section className="menu-section" id="menu" ref={menuRef}>
        <div className="menu-meta">
          <div>
            <div className="menu-meta-count">{filtered.length}</div>
            <div className="menu-meta-label">
              {t("items found", "ምግቦች ተገኝተዋል")}
            </div>
          </div>
          <div className="menu-meta-label">
            {selectedCategory !== "All"
              ? `${t("Category", "ምድብ")}: ${selectedCategory}`
              : t("All Categories", "ሁሉም ምድቦች")}
          </div>
        </div>

        <div className="menu-grid">
          {filtered.length === 0 ? (
            <div className="empty-state">
              <span className="empty-state-icon">🍽</span>
              <p>{t("No items found. Try a different search.", "ምንም አልተገኘም።")}</p>
            </div>
          ) : (
            filtered.map((item) => (
              <div
                key={item.id}
                className={`menu-card${selectedItem === item.id ? " selected-card" : ""}`}
                onClick={() => {
                  setSelectedItem(item.id);
                  setSelectedCategory(item.category);
                }}
              >
                <div className="menu-img-wrap">
                  <img
                    src={item.image}
                    alt={item.name[language]}
                    className="menu-image"
                    loading="lazy"
                  />
                  <div className="menu-img-overlay" />
                  <span className="menu-cat-badge">{item.category}</span>
                </div>
                <div className="menu-card-body">
                  <div className="menu-card-name">{item.name[language]}</div>
                  {language === "am" && (
                    <div className="menu-card-subname">{item.name.en}</div>
                  )}
                  <div className="menu-card-footer">
                    <div className="menu-card-price">
                      {item.price.toLocaleString()}
                      <span>ETB</span>
                    </div>
                    <div className="menu-card-tag">{item.category}</div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* ── ABOUT ── */}
      <section className="about-section">
        <div className="about-inner">
          <div className="about-logo-wrap">
            <img src={logo} alt="Betul Cafe" className="about-logo" />
            <div className="about-logo-deco" />
            <div className="about-logo-deco2" />
          </div>
          <div className="about-content">
            <span className="section-label">{t("Our Story", "ታሪካችን")}</span>
            <h2 className="about-title">{t("About Betul Cafe", "ስለ በቱል ካፌ")}</h2>
            <p className="about-text">
              {t(
                "Betul Cafe is a premier dining destination in Wollo Kombolcha, offering an exceptional blend of traditional Ethiopian flavors and modern international cuisine.",
                "በቱል ካፌ በወሎ ኮምቦልቻ ውስጥ የሚገኝ ምርጥ ምግብ ቤት ሲሆን፣ ባህላዊ የኢትዮጵያ ምግቦችና ዘመናዊ ዓለምአቀፋዊ ምግቦችን ያቀርባል።"
              )}
            </p>
            <p className="about-text">
              {t(
                "This digital menu was crafted by Empire Digital — helping Ethiopian businesses modernize their customer experience with QR code technology.",
                "ይህ ዲጂታል ሜኑ በ Empire Digital የተሰራ ሲሆን፣ የኢትዮጵያ ንግዶች QR ኮድ ቴክኖሎጂ ተጠቅመው ደንበኞቻቸውን ዘመናዊ አገልግሎት እንዲሰጡ ይረዳል።"
              )}
            </p>

            <div className="about-stats">
              <div>
                <span className="about-stat-num">40+</span>
                <span className="about-stat-lbl">{t("Menu Items", "ምግቦች")}</span>
              </div>
              <div>
                <span className="about-stat-num">9</span>
                <span className="about-stat-lbl">{t("Categories", "ምድቦች")}</span>
              </div>
              <div>
                <span className="about-stat-num">2</span>
                <span className="about-stat-lbl">{t("Languages", "ቋንቋዎች")}</span>
              </div>
            </div>

            <div className="about-contacts">
              <a href="tel:0991642887" className="about-contact-item">
                📞 0991642887
              </a>
              <span className="about-contact-item">
                📍 Wollo Kombolcha
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── FOOTER ── */}
      <footer className="footer">
        <div className="footer-brand">Betul Cafe</div>
        <div className="footer-tagline">
          {t("Fresh Taste • Premium Experience", "ትኩስ ጣዕም • ምርጥ አገልግሎት")}
        </div>
        <div className="footer-divider" />
        <div className="footer-copy">© 2026 Betul Cafe. All rights reserved.</div>
        <div className="footer-empire">
          Digital Menu by <strong>EMPIRE DIGITAL</strong>
        </div>
      </footer>

    </div>
  );
}

export default App;
