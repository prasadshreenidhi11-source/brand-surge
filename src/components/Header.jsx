import { useState } from "react";
import { useLanguage } from "./language/LanguageContext";
import "./Header.css";

const translations = {
  en: {
    shopEco: "Shop Eco",
    shopExpress: "Shop Express",
    shopPremium: "Shop Premium",
    search: "Search here...",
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
    search: "यहाँ खोजें...",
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
    search: "ಇಲ್ಲಿ ಹುಡುಕಿ...",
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

/* =========================================================
   MEGA MENU DATA
========================================================= */

const megaMenus = {
  shop: {
    title: "Shop All Merch",

    columns: [
      [
        {
          label: "Bags",
          url: "https://brandsurge.com.au/promotional-bags/",
        },
        {
          label: "Conference & Events",
          url: "https://brandsurge.com.au/promotional-conference-event/",
        },
        {
          label: "Drinkware",
          url: "https://brandsurge.com.au/promotional-drinkware/",
        },
        {
          label: "Gifts & Giveaways",
          url: "https://brandsurge.com.au/promotional-giveaways/",
        },
      ],

      [
        {
          label: "Headwear",
          url: "https://brandsurge.com.au/promotional-headwear/",
        },
        {
          label: "Health & Beauty",
          url: "https://brandsurge.com.au/promotional-health-beauty/",
        },
        {
          label: "Leisure & Outdoors",
          url: "https://brandsurge.com.au/promotional-outdoor/",
        },
        {
          label: "Office & Stationery",
          url: "https://brandsurge.com.au/promotional-office-stationery/",
        },
      ],

      [
        {
          label: "Print",
          url: "https://brandsurge.com.au/promotional-print/",
        },
        {
          label: "Technology & Gadgets",
          url: "https://brandsurge.com.au/promotional-tech-gadgets/",
        },
        {
          label: "Keyrings & Tools",
          url: "https://brandsurge.com.au/promotional-keyrings-tools/",
        },
      ],
    ],
  },

  clothing: {
    title: "Clothing & Workwear",

    columns: [
      [
        {
          label: "Business Shirts",
          url: "https://brandsurge.com.au/promotional-clothing/custom-branded-business-shirts/",
        },
        {
          label: "Clothing Accessories",
          url: "https://brandsurge.com.au/promotional-clothing/custom-branded-clothing-accessories/",
        },
        {
          label: "Corporate Wear",
          url: "https://brandsurge.com.au/promotional-clothing/custom-branded-corporate-wear/",
        },
        {
          label: "Footwear & Socks",
          url: "https://brandsurge.com.au/promotional-clothing/custom-branded-footwear/",
        },
      ],

      [
        {
          label: "Hospitality & Healthcare",
          url: "https://brandsurge.com.au/promotional-clothing/custom-branded-hospitality-healthcare/",
        },
        {
          label: "Jackets & Vests",
          url: "https://brandsurge.com.au/promotional-clothing/custom-branded-promotional-jackets/",
        },
        {
          label: "Sportswear & Activewear",
          url: "https://brandsurge.com.au/promotional-clothing/custom-branded-sportswear-activewear/",
        },
        {
          label: "Workwear & Hi Vis",
          url: "https://brandsurge.com.au/promotional-clothing/custom-branded-hi-vis-workwear/",
        },
      ],

      [
        {
          label: "Hoodies & Sweatshirts",
          url: "https://brandsurge.com.au/clothing-workwear/hoodies-sweatshirts/",
        },
        {
          label: "Pants & Shorts",
          url: "https://brandsurge.com.au/clothing-workwear/pants-shorts/",
        },
        {
          label: "Polo Shirts",
          url: "https://brandsurge.com.au/promotional-clothing/custom-branded-polo-shirts/",
        },
        {
          label: "T-Shirts & Singlets",
          url: "https://brandsurge.com.au/clothing-workwear/t-shirts-singlets/",
        },
      ],
    ],
  },

  australian: {
    title: "Australian Made",

    columns: [
      [
        {
          label: "All Australian Made Products",
          url: "https://brandsurge.com.au/promotional-australian-made-products/",
        },
        {
          label: "Australian Made Calendars",
          url: "https://brandsurge.com.au/promotional-australian-made-products/custom-branded-calendars/",
        },
        {
          label: "Australian Made Confectionery",
          url: "https://brandsurge.com.au/promotional-australian-made-products/custom-branded-confectionery/",
        },
      ],

      [
        {
          label: "Australian Made Magnets",
          url: "https://brandsurge.com.au/promotional-australian-made-products/custom-branded-magnets/",
        },
        {
          label: "Australian Made Mouse Mats",
          url: "https://brandsurge.com.au/promotional-australian-made-products/custom-branded-mouse-mats/",
        },
        {
          label: "Australian Made Stationery",
          url: "https://brandsurge.com.au/promotional-australian-made-products/custom-branded-stationery/",
        },
      ],

      [
        {
          label: "Australian Made Stickers",
          url: "https://brandsurge.com.au/promotional-australian-made-products/custom-branded-stickers/",
        },
      ],
    ],
  },

  eco: {
    title: "Eco",

    columns: [
      [
        {
          label: "All Eco Products & Gifts",
          url: "https://brandsurge.com.au/promotional-eco-friendly-products/",
        },
        {
          label: "Eco Bags",
          url: "#",
          hasMore: true,
        },
        {
          label: "Eco Clothing",
          url: "https://brandsurge.com.au/promotional-eco-friendly-products/clothing/",
          hasMore: true,
        },
        {
          label: "Eco Office & Stationery",
          url: "https://brandsurge.com.au/promotional-eco-friendly-products/eco-office-stationery/",
          hasMore: true,
        },
      ],

      [
        {
          label: "Eco Drinkware",
          url: "#",
          hasMore: true,
        },
        {
          label: "Eco Games & Toys",
          url: "https://brandsurge.com.au/promotional-eco-friendly-products/eco-games-toys/",
        },
        {
          label: "Eco Gifts",
          url: "https://brandsurge.com.au/promotional-eco-friendly-products/branded-eco-gifts/",
        },
        {
          label: "Eco Headwear",
          url: "https://brandsurge.com.au/eco/eco-headwear/",
          hasMore: true,
        },
      ],

      [
        {
          label: "Eco Health & Beauty",
          url: "https://brandsurge.com.au/promotional-eco-friendly-products/health-beauty/",
        },
        {
          label: "Eco Home & Living",
          url: "https://brandsurge.com.au/promotional-eco-friendly-products/home-living/",
        },
        {
          label: "Eco Keyrings & Tools",
          url: "https://brandsurge.com.au/promotional-eco-friendly-products/keyrings-tools/",
        },
        {
          label: "Eco Leisure & Outdoors",
          url: "https://brandsurge.com.au/promotional-eco-friendly-products/leisure-outdoor/",
        },
      ],

      [
        {
          label: "Eco Tech & Gadgets",
          url: "https://brandsurge.com.au/promotional-eco-friendly-products/tech-gadgets/",
        },
      ],
    ],
  },

  express: {
    title: "Express",

    columns: [
      [
        {
          label: "Express Bags",
          url: "https://brandsurge.com.au/promotional-express-products/custom-branded-express-bags/",
        },
        {
          label: "Express Drinkware",
          url: "https://brandsurge.com.au/promotional-express-products/custom-branded-express-drinkware/",
          hasMore: true,
        },
        {
          label: "Express Gifts & Giveaways",
          url: "https://brandsurge.com.au/promotional-express-products/custom-branded-express-gifts-giveaways/",
          hasMore: true,
        },
        {
          label: "Express Headwear",
          url: "https://brandsurge.com.au/promotional-express-products/custom-branded-express-headwear/",
        },
        {
          label: "Express Health & Beauty",
          url: "https://brandsurge.com.au/promotional-express-products/custom-branded-express-health-beauty/",
        },
      ],

      [
        {
          label: "Express Home & Living",
          url: "https://brandsurge.com.au/promotional-express-products/custom-branded-express-home-living/",
        },
        {
          label: "Express Keyrings & Tools",
          url: "https://brandsurge.com.au/promotional-express-products/custom-branded-express-keyrings-tools/",
        },
        {
          label: "Express Leisure & Outdoors",
          url: "https://brandsurge.com.au/promotional-express-products/custom-branded-express-outdoor/",
        },
        {
          label: "Express Office & Stationery",
          url: "https://brandsurge.com.au/promotional-express-products/custom-branded-express-office-stationery/",
          hasMore: true,
        },
        {
          label: "Express Tech & Gadgets",
          url: "https://brandsurge.com.au/promotional-express-products/custom-branded-express-tech-gadgets/",
        },
      ],
    ],
  },

  premium: {
    title: "Premium",

    columns: [
      [
        {
          label: "Premium Bags",
          url: "https://brandsurge.com.au/premium-promotional-merchandise/custom-branded-premium-bags/",
        },
        {
          label: "Premium Clothing",
          url: "https://brandsurge.com.au/premium-promotional-merchandise/custom-branded-premium-clothing/",
          hasMore: true,
        },
        {
          label: "Premium Drinkware",
          url: "https://brandsurge.com.au/premium-promotional-merchandise/custom-branded-premium-drinkware/",
          hasMore: true,
        },
        {
          label: "Premium Gifts",
          url: "https://brandsurge.com.au/premium-promotional-merchandise/custom-branded-premium-gifts/",
        },
        {
          label: "Premium Headwear",
          url: "https://brandsurge.com.au/premium-promotional-merchandise/custom-branded-premium-headwear/",
          hasMore: true,
        },
      ],

      [
        {
          label: "Premium Health & Beauty",
          url: "https://brandsurge.com.au/premium-promotional-merchandise/custom-branded-premium-health-beauty/",
        },
        {
          label: "Premium Home & Living",
          url: "https://brandsurge.com.au/premium-promotional-merchandise/custom-branded-premium-home-living/",
        },
        {
          label: "Premium Leisure & Outdoors",
          url: "https://brandsurge.com.au/premium-promotional-merchandise/custom-branded-premium-outdoor/",
        },
        {
          label: "Premium Office & Stationery",
          url: "https://brandsurge.com.au/premium-promotional-merchandise/custom-branded-premium-office-stationery/",
          hasMore: true,
        },
        {
          label: "Premium Tech & Gadgets",
          url: "https://brandsurge.com.au/premium-promotional-merchandise/custom-branded-premium-tech-gadgets/",
        },
      ],
    ],
  },
};

/* =========================================================
   MEGA MENU COMPONENT
========================================================= */

function MegaMenu({ menu }) {
  return (
    <div className="mega-menu">
      <div className="mega-menu-inner">

        <div className="mega-menu-title">
          {menu.title}
        </div>

        <div className="mega-menu-columns">

          {menu.columns.map((column, columnIndex) => (
            <div
              className="mega-menu-column"
              key={columnIndex}
            >

              {column.map((item, itemIndex) => (
                <a
                  key={itemIndex}
                  href={item.url}
                  className="mega-menu-link"
                >
                  <span>{item.label}</span>

                  {item.hasMore && (
                    <span className="mega-more">
                      ›
                    </span>
                  )}
                </a>
              ))}

            </div>
          ))}

        </div>
      </div>
    </div>
  );
}

/* =========================================================
   HEADER
========================================================= */

function Header() {
  const { language, setLanguage } = useLanguage();

  const [menuOpen, setMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState(null);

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
          <img
            src="/images/logo.png"
            alt="Brand Surge"
          />
        </a>


        {/* QUICK LINKS */}

        <div className="quick-links">

          <a
            href="#eco"
            className="quick-link"
          >
            <span className="quick-icon eco-icon">
              Eco
            </span>

            <span>
              {t.shopEco}
            </span>
          </a>


          <a
            href="#express"
            className="quick-link"
          >
            <span className="quick-icon express-icon">
              ↯
            </span>

            <span>
              {t.shopExpress}
            </span>
          </a>


          <a
            href="#premium"
            className="quick-link"
          >
            <span className="quick-icon premium-icon">
              ♛
            </span>

            <span>
              {t.shopPremium}
            </span>
          </a>

        </div>


        {/* PHONE */}

        <a
          href="tel:0735234809"
          className="phone-number"
        >
          <span className="phone-icon">
            ⌕
          </span>

          <span>
            07 3523 4809
          </span>
        </a>


        {/* SEARCH */}

        <div className="header-search">

          <input
            type="text"
            placeholder={t.search}
          />

        </div>


        {/* ACCOUNT */}

        <a
          href="/login"
          className="account-button"
        >
          <span className="account-icon">

            <span className="account-head"></span>

            <span className="account-body"></span>

          </span>

          <span>
            {t.account}
          </span>

        </a>


        {/* CART */}

        <button
          className="cart-button"
          aria-label="Cart"
        >
          <span className="cart-icon"></span>
        </button>


        {/* LANGUAGE */}

        <div className="language-selector">

          <span className="language-icon">
            🌐
          </span>

          <select
            value={language}
            onChange={(e) =>
              setLanguage(e.target.value)
            }
            aria-label="Select language"
          >
            <option value="en">
              English
            </option>

            <option value="hi">
              हिंदी
            </option>

            <option value="kn">
              ಕನ್ನಡ
            </option>

          </select>

        </div>

      </div>


      {/* =================================================
          DESKTOP NAVIGATION + MEGA MENUS
      ================================================= */}

      <nav
        className="main-navigation"
        onMouseLeave={() =>
          setActiveMegaMenu(null)
        }
      >

        {/* SHOP ALL MERCH */}

        <div
          className="nav-mega-item"
          onMouseEnter={() =>
            setActiveMegaMenu("shop")
          }
        >

          <button
            className="nav-mega-trigger"
            onClick={() =>
              setActiveMegaMenu(
                activeMegaMenu === "shop"
                  ? null
                  : "shop"
              )
            }
          >
            {t.shopAll}

            <span className="nav-arrow"></span>
          </button>


          {activeMegaMenu === "shop" && (
            <MegaMenu
              menu={megaMenus.shop}
            />
          )}

        </div>


        {/* CLOTHING & WORKWEAR */}

        <div
          className="nav-mega-item"
          onMouseEnter={() =>
            setActiveMegaMenu("clothing")
          }
        >

          <button
            className="nav-mega-trigger"
            onClick={() =>
              setActiveMegaMenu(
                activeMegaMenu === "clothing"
                  ? null
                  : "clothing"
              )
            }
          >
            {t.clothing}

            <span className="nav-arrow"></span>
          </button>


          {activeMegaMenu === "clothing" && (
            <MegaMenu
              menu={megaMenus.clothing}
            />
          )}

        </div>


        {/* AUSTRALIAN MADE */}

        <div
          className="nav-mega-item"
          onMouseEnter={() =>
            setActiveMegaMenu("australian")
          }
        >

          <button
            className="nav-mega-trigger"
            onClick={() =>
              setActiveMegaMenu(
                activeMegaMenu === "australian"
                  ? null
                  : "australian"
              )
            }
          >
            {t.australian}

            <span className="nav-arrow"></span>
          </button>


          {activeMegaMenu === "australian" && (
            <MegaMenu
              menu={megaMenus.australian}
            />
          )}

        </div>


        {/* ECO */}

        <div
          className="nav-mega-item"
          onMouseEnter={() =>
            setActiveMegaMenu("eco")
          }
        >

          <button
            className="nav-mega-trigger"
            onClick={() =>
              setActiveMegaMenu(
                activeMegaMenu === "eco"
                  ? null
                  : "eco"
              )
            }
          >
            {t.eco}

            <span className="nav-arrow"></span>
          </button>


          {activeMegaMenu === "eco" && (
            <MegaMenu
              menu={megaMenus.eco}
            />
          )}

        </div>


        {/* EXPRESS */}

        <div
          className="nav-mega-item"
          onMouseEnter={() =>
            setActiveMegaMenu("express")
          }
        >

          <button
            className="nav-mega-trigger"
            onClick={() =>
              setActiveMegaMenu(
                activeMegaMenu === "express"
                  ? null
                  : "express"
              )
            }
          >
            {t.express}

            <span className="nav-arrow"></span>
          </button>


          {activeMegaMenu === "express" && (
            <MegaMenu
              menu={megaMenus.express}
            />
          )}

        </div>


        {/* PREMIUM */}

        <div
          className="nav-mega-item"
          onMouseEnter={() =>
            setActiveMegaMenu("premium")
          }
        >

          <button
            className="nav-mega-trigger"
            onClick={() =>
              setActiveMegaMenu(
                activeMegaMenu === "premium"
                  ? null
                  : "premium"
              )
            }
          >
            {t.premium}

            <span className="nav-arrow"></span>
          </button>


          {activeMegaMenu === "premium" && (
            <MegaMenu
              menu={megaMenus.premium}
            />
          )}

        </div>


        {/* FAQS */}

        <a href="#faqs">
          {t.faqs}
        </a>


        {/* ABOUT */}

        <a href="#about">
          {t.about}
        </a>

      </nav>


      {/* =================================================
          MOBILE NAVIGATION
      ================================================= */}

      <div
        className={`mobile-navigation ${
          menuOpen ? "open" : ""
        }`}
      >

        <div className="mobile-navigation-header">

          <span>
            {t.menu}
          </span>

          <button
            onClick={() =>
              setMenuOpen(false)
            }
          >
            ×
          </button>

        </div>


        <a
          href="#shop"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          {t.shopAll}
        </a>


        <a
          href="#clothing"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          {t.clothing}
        </a>


        <a
          href="#australian"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          {t.australian}
        </a>


        <a
          href="#eco"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          {t.eco}
        </a>


        <a
          href="#express"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          {t.express}
        </a>


        <a
          href="#premium"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          {t.premium}
        </a>


        <a
          href="#faqs"
          onClick={() =>
            setMenuOpen(false)
          }
        >
          {t.faqs}
        </a>


        <a
          href="#about"
          onClick={() =>
            setMenuOpen(false)
          }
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

            <option value="en">
              English
            </option>

            <option value="hi">
              हिंदी
            </option>

            <option value="kn">
              ಕನ್ನಡ
            </option>

          </select>

        </div>

      </div>


      {/* =================================================
          MOBILE OVERLAY
      ================================================= */}

      {menuOpen && (
        <div
          className="mobile-overlay"
          onClick={() =>
            setMenuOpen(false)
          }
        ></div>
      )}

    </header>
  );
}

export default Header;