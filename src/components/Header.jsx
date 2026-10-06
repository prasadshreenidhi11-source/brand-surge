import { useState } from "react";
import { useLanguage } from "./language/LanguageContext";
import "./Header.css";

const translations = {
  en: {
    shopEco: "Shop Eco",
    shopExpress: "Shop Express",
    shopPremium: "Shop Premium",
    search: "Good merch starts with a search...",
    account: "ACCOUNT",

    shopAll: "Shop All Merch",
    clothing: "Clothing & Workwear",
    australian: "Australian Made",
    eco: "Eco",
    express: "Express",
    premium: "Premium",
    faqs: "FAQs",
    about: "About Us",

    menu: "Menu",
    language: "Language",
  },

  hi: {
    shopEco: "इको खरीदें",
    shopExpress: "एक्सप्रेस खरीदें",
    shopPremium: "प्रीमियम खरीदें",
    search: "अच्छा मर्च एक खोज से शुरू होता है...",
    account: "अकाउंट",

    shopAll: "सभी मर्च खरीदें",
    clothing: "कपड़े और वर्कवियर",
    australian: "ऑस्ट्रेलियन मेड",
    eco: "इको",
    express: "एक्सप्रेस",
    premium: "प्रीमियम",
    faqs: "अक्सर पूछे जाने वाले सवाल",
    about: "हमारे बारे में",

    menu: "मेनू",
    language: "भाषा",
  },

  kn: {
    shopEco: "ಇಕೋ ಖರೀದಿಸಿ",
    shopExpress: "ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಖರೀದಿಸಿ",
    shopPremium: "ಪ್ರೀಮಿಯಂ ಖರೀದಿಸಿ",
    search: "ಉತ್ತಮ ಮರ್ಚ್ ಹುಡುಕಾಟದಿಂದ ಪ್ರಾರಂಭವಾಗುತ್ತದೆ...",
    account: "ಖಾತೆ",

    shopAll: "ಎಲ್ಲಾ ಮರ್ಚ್ ಖರೀದಿಸಿ",
    clothing: "ಬಟ್ಟೆ ಮತ್ತು ವರ್ಕ್‌ವೇರ್",
    australian: "ಆಸ್ಟ್ರೇಲಿಯನ್ ಮೇಡ್",
    eco: "ಇಕೋ",
    express: "ಎಕ್ಸ್‌ಪ್ರೆಸ್",
    premium: "ಪ್ರೀಮಿಯಂ",
    faqs: "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು",
    about: "ನಮ್ಮ ಬಗ್ಗೆ",

    menu: "ಮೆನು",
    language: "ಭಾಷೆ",
  },
};

function Header() {
  const { language, setLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const t = translations[language] || translations.en;

  return (
    <header className="site-header">
      {/* ================= MAIN HEADER ================= */}
      <div className="header-main">

        {/* MOBILE MENU BUTTON */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        {/* LOGO */}
        <a href="/" className="brand-logo">
          <img src="/images/logo.png" alt="Brand Surge" />
        </a>

        {/* QUICK LINKS */}
        <div className="quick-links">

          <a href="#eco" className="quick-link">
            <span className="quick-icon eco-icon">
              Eco
            </span>
            <span>{t.shopEco}</span>
          </a>

          <a href="#express" className="quick-link">
            <span className="quick-icon express-icon">
              ↯
            </span>
            <span>{t.shopExpress}</span>
          </a>

          <a href="#premium" className="quick-link">
            <span className="quick-icon premium-icon">
              ⌄
            </span>
            <span>{t.shopPremium}</span>
          </a>

        </div>

        {/* PHONE */}
        <a href="tel:0735234809" className="phone-number">
          <span className="phone-icon">⌕</span>
          <span>07 3523 4809</span>
        </a>

        {/* SEARCH */}
        <div className="header-search">
          <input
            type="text"
            placeholder={t.search}
          />

          <button aria-label="Search">
            <span className="search-icon"></span>
          </button>
        </div>

        {/* ACCOUNT */}
        <a href="/login" className="account-button">
  <span className="account-icon">
    <span className="account-head"></span>
    <span className="account-body"></span>
  </span>
  <span>{t.account}</span>
</a>

        {/* CART */}
        <button
          className="cart-button"
          aria-label="Cart"
        >
          <span className="cart-icon">
            <span></span>
          </span>
        </button>

        {/* LANGUAGE */}
        <div className="language-selector">
          <span className="language-icon">🌐</span>

          <select
            value={language}
            onChange={(e) => setLanguage(e.target.value)}
            aria-label="Select language"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="kn">ಕನ್ನಡ</option>
          </select>
        </div>

      </div>

      {/* ================= DESKTOP NAVIGATION ================= */}
      <nav className="main-navigation">

        <a href="#shop">
          {t.shopAll}
          <span className="nav-arrow"></span>
        </a>

        <a href="#clothing">
          {t.clothing}
          <span className="nav-arrow"></span>
        </a>

        <a href="#australian">
          {t.australian}
          <span className="nav-arrow"></span>
        </a>

        <a href="#eco">
          {t.eco}
          <span className="nav-arrow"></span>
        </a>

        <a href="#express">
          {t.express}
          <span className="nav-arrow"></span>
        </a>

        <a href="#premium">
          {t.premium}
          <span className="nav-arrow"></span>
        </a>

        <a href="#faqs">
          {t.faqs}
        </a>

        <a href="#about">
          {t.about}
        </a>

      </nav>

      {/* ================= MOBILE NAVIGATION ================= */}
      <div
        className={`mobile-navigation ${
          menuOpen ? "open" : ""
        }`}
      >

        <div className="mobile-navigation-header">
          <span>{t.menu}</span>

          <button
            onClick={() => setMenuOpen(false)}
          >
            ×
          </button>
        </div>

        <a
          href="#shop"
          onClick={() => setMenuOpen(false)}
        >
          {t.shopAll}
        </a>

        <a
          href="#clothing"
          onClick={() => setMenuOpen(false)}
        >
          {t.clothing}
        </a>

        <a
          href="#australian"
          onClick={() => setMenuOpen(false)}
        >
          {t.australian}
        </a>

        <a
          href="#eco"
          onClick={() => setMenuOpen(false)}
        >
          {t.eco}
        </a>

        <a
          href="#express"
          onClick={() => setMenuOpen(false)}
        >
          {t.express}
        </a>

        <a
          href="#premium"
          onClick={() => setMenuOpen(false)}
        >
          {t.premium}
        </a>

        <a
          href="#faqs"
          onClick={() => setMenuOpen(false)}
        >
          {t.faqs}
        </a>

        <a
          href="#about"
          onClick={() => setMenuOpen(false)}
        >
          {t.about}
        </a>

        {/* MOBILE LANGUAGE */}
        <div className="mobile-language-selector">

          <span>
            🌐 {t.language}
          </span>

          <select
            value={language}
            onChange={(e) =>
              setLanguage(e.target.value)
            }
            aria-label="Select language"
          >
            <option value="en">English</option>
            <option value="hi">हिंदी</option>
            <option value="kn">ಕನ್ನಡ</option>
          </select>

        </div>

      </div>

      {/* MOBILE OVERLAY */}
      {menuOpen && (
        <div
          className="mobile-overlay"
          onClick={() => setMenuOpen(false)}
        ></div>
      )}

    </header>
  );
}

export default Header;