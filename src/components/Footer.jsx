import { useState } from "react";
import {
  Phone,
  Mail,
  MapPin,
  ChevronUp,
  ArrowRight,
} from "lucide-react";

import { useLanguage } from "./language/LanguageContext";
import "./Footer.css";

const translations = {
  en: {
    navigate: "Navigate",
    vectorGuide: "Vector File Guide",
    ecoMerch: "Eco Merch",
    expressMerch: "Express Merch",
    premiumMerch: "Premium Merch",
    decoration: "Decoration Options",
    faqs: "FAQs",
    about: "About Us",
    contact: "Contact Us",
    blog: "Blog",
    sitemap: "Sitemap",

    shop: "Shop",
    shopAll: "Shop All Merch",
    clothing: "Clothing & Workwear",
    australianMade: "Australian Made",
    eco: "Eco",
    express: "Express",
    premium: "Premium",

    ourBrands: "Our Brands",
    viewAll: "View All",

    policies: "Policies",
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",
    marketing: "Marketing Rules",

    stayLoop: "Stay in the loop",
    newsletter:
      "New products, merch ideas and the occasional offer.",
    emailPlaceholder: "Enter your email",
    subscribe: "Subscribe",

    backTop: "Back to top",

    imageBrand: "Brand Surge",
    earthPositive: "Earth Positive Business",
    appa: "APPA Member",
  },

  hi: {
    navigate: "नेविगेट करें",
    vectorGuide: "वेक्टर फाइल गाइड",
    ecoMerch: "इको मर्च",
    expressMerch: "एक्सप्रेस मर्च",
    premiumMerch: "प्रीमियम मर्च",
    decoration: "डेकोरेशन विकल्प",
    faqs: "अक्सर पूछे जाने वाले सवाल",
    about: "हमारे बारे में",
    contact: "संपर्क करें",
    blog: "ब्लॉग",
    sitemap: "साइटमैप",

    shop: "खरीदें",
    shopAll: "सभी मर्च खरीदें",
    clothing: "कपड़े और वर्कवियर",
    australianMade: "ऑस्ट्रेलियन मेड",
    eco: "इको",
    express: "एक्सप्रेस",
    premium: "प्रीमियम",

    ourBrands: "हमारे ब्रांड",
    viewAll: "सभी देखें",

    policies: "नीतियां",
    privacy: "प्राइवेसी पॉलिसी",
    terms: "नियम और शर्तें",
    marketing: "मार्केटिंग नियम",

    stayLoop: "अपडेट से जुड़े रहें",
    newsletter:
      "नए प्रोडक्ट्स, मर्च आइडिया और कभी-कभी खास ऑफर।",
    emailPlaceholder: "अपना ईमेल दर्ज करें",
    subscribe: "सब्सक्राइब करें",

    backTop: "ऊपर जाएं",

    imageBrand: "Brand Surge",
    earthPositive: "Earth Positive Business",
    appa: "APPA Member",
  },

  kn: {
    navigate: "ನ್ಯಾವಿಗೇಟ್",
    vectorGuide: "ವೆಕ್ಟರ್ ಫೈಲ್ ಗೈಡ್",
    ecoMerch: "ಇಕೋ ಮರ್ಚ್",
    expressMerch: "ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಮರ್ಚ್",
    premiumMerch: "ಪ್ರೀಮಿಯಂ ಮರ್ಚ್",
    decoration: "ಡೆಕೋರೇಶನ್ ಆಯ್ಕೆಗಳು",
    faqs: "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು",
    about: "ನಮ್ಮ ಬಗ್ಗೆ",
    contact: "ಸಂಪರ್ಕಿಸಿ",
    blog: "ಬ್ಲಾಗ್",
    sitemap: "ಸೈಟ್‌ಮ್ಯಾಪ್",

    shop: "ಖರೀದಿಸಿ",
    shopAll: "ಎಲ್ಲಾ ಮರ್ಚ್ ಖರೀದಿಸಿ",
    clothing: "ಬಟ್ಟೆ ಮತ್ತು ವರ್ಕ್‌ವೇರ್",
    australianMade: "ಆಸ್ಟ್ರೇಲಿಯನ್ ಮೇಡ್",
    eco: "ಇಕೋ",
    express: "ಎಕ್ಸ್‌ಪ್ರೆಸ್",
    premium: "ಪ್ರೀಮಿಯಂ",

    ourBrands: "ನಮ್ಮ ಬ್ರ್ಯಾಂಡ್‌ಗಳು",
    viewAll: "ಎಲ್ಲವನ್ನೂ ನೋಡಿ",

    policies: "ನೀತಿಗಳು",
    privacy: "ಗೌಪ್ಯತಾ ನೀತಿ",
    terms: "ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು",
    marketing: "ಮಾರ್ಕೆಟಿಂಗ್ ನಿಯಮಗಳು",

    stayLoop: "ನಮ್ಮೊಂದಿಗೆ ಸಂಪರ್ಕದಲ್ಲಿರಿ",
    newsletter:
      "ಹೊಸ ಉತ್ಪನ್ನಗಳು, ಮರ್ಚ್ ಐಡಿಯಾಗಳು ಮತ್ತು ಕೆಲವೊಮ್ಮೆ ವಿಶೇಷ ಆಫರ್‌ಗಳು.",
    emailPlaceholder: "ನಿಮ್ಮ ಇಮೇಲ್ ನಮೂದಿಸಿ",
    subscribe: "ಸಬ್‌ಸ್ಕ್ರೈಬ್ ಮಾಡಿ",

    backTop: "ಮೇಲಕ್ಕೆ ಹೋಗಿ",

    imageBrand: "Brand Surge",
    earthPositive: "Earth Positive Business",
    appa: "APPA Member",
  },
};

function Footer() {
  const [email, setEmail] = useState("");

  const { language } = useLanguage();

  const t = translations[language] || translations.en;

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
  };

  return (
    <footer className="footer">

      {/* MAIN FOOTER */}

      <div className="footer-main">

        {/* BRAND / CONTACT */}

        <div className="footer-brand-column">

          <img
            src="/images/footer-logo.png"
            alt={t.imageBrand}
            className="footer-logo"
          />

          <div className="footer-contact">

            <a href="tel:0735234809">
              <Phone />
              <span>07 3523 4809</span>
            </a>

            <a href="mailto:info@brandsurge.com.au">
              <Mail />
              <span>info@brandsurge.com.au</span>
            </a>

            <div className="footer-location">
              <MapPin />
              <span>Crestmead, QLD Australia</span>
            </div>

          </div>

          <div className="social-icons">

  <a
    href="https://www.facebook.com/"
    target="_blank"
    rel="noreferrer"
    className="social-icon"
    aria-label="Facebook"
  >
    <i className="fa-brands fa-facebook-f"></i>
  </a>

  <a
    href="https://www.instagram.com/"
    target="_blank"
    rel="noreferrer"
    className="social-icon"
    aria-label="Instagram"
  >
    <i className="fa-brands fa-instagram"></i>
  </a>

  <a
    href="https://www.linkedin.com/"
    target="_blank"
    rel="noreferrer"
    className="social-icon"
    aria-label="LinkedIn"
  >
    <i className="fa-brands fa-linkedin-in"></i>
  </a>

  <a
    href="https://www.tiktok.com/"
    target="_blank"
    rel="noreferrer"
    className="social-icon"
    aria-label="TikTok"
  >
    <i className="fa-brands fa-tiktok"></i>
  </a>

</div>

          {/* EARTH POSITIVE */}

          <div className="footer-earth">

            <img
              src="/images/earth-positive.png"
              alt={t.earthPositive}
            />

          </div>

        </div>

        {/* NAVIGATE */}

        <div className="footer-column">

          <h3>{t.navigate}</h3>

          <a href="#">{t.vectorGuide}</a>
          <a href="#">{t.ecoMerch}</a>
          <a href="#">{t.expressMerch}</a>
          <a href="#">{t.premiumMerch}</a>
          <a href="#">{t.decoration}</a>
          <a href="#">{t.faqs}</a>
          <a href="#">{t.about}</a>
          <a href="#">{t.contact}</a>
          <a href="#">{t.blog}</a>
          <a href="#">{t.sitemap}</a>

        </div>

        {/* SHOP */}

        <div className="footer-column">

          <h3>{t.shop}</h3>

          <a href="#">{t.shopAll}</a>
          <a href="#">{t.clothing}</a>
          <a href="#">{t.australianMade}</a>
          <a href="#">{t.eco}</a>
          <a href="#">{t.express}</a>
          <a href="#">{t.premium}</a>

        </div>

        {/* BRANDS */}

        <div className="footer-column">

          <h3>{t.ourBrands}</h3>

          <a href="#">Stormtech</a>
          <a href="#">AS Colour</a>
          <a href="#">Biz Collection</a>
          <a href="#">Winning Spirit</a>
          <a href="#">Syzmik</a>
          <a href="#">Benchmark</a>
          <a href="#">Legend</a>
          <a href="#">Australian Industrial Wear</a>
          <a href="#">Biz Corporates</a>
          <a href="#">{t.viewAll}</a>

        </div>

        {/* POLICIES */}

        <div className="footer-column">

          <h3>{t.policies}</h3>

          <a href="/policies#privacy-policy">
            {t.privacy}
          </a>

          <a href="/policies#terms-conditions">
            {t.terms}
          </a>

          <a href="/policies#marketing-rules">
            {t.marketing}
          </a>

        </div>

        {/* NEWSLETTER */}

        <div className="footer-newsletter">

          <h3>{t.stayLoop}</h3>

          <p>
            {t.newsletter}
          </p>

          <form onSubmit={handleSubmit}>

            <input
              type="email"
              placeholder={t.emailPlaceholder}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />

            <button
              type="submit"
              aria-label={t.subscribe}
            >
              <ArrowRight />
            </button>

          </form>

          {/* APPA */}

          <div className="footer-appa">

            <img
              src="/images/appa-member.png"
              alt={t.appa}
            />

          </div>

        </div>

      </div>

      {/* BOTTOM BLUE BAR */}

      <div className="footer-bottom">

        <div className="footer-bottom-left">
          © 2026 Brand Surge.
        </div>

        <div className="footer-payment-methods">

          <div className="payment-logo">
            <img
              src="/images/payment-mastercard.png"
              alt="Mastercard"
            />
          </div>

          <div className="payment-logo">
            <img
              src="/images/payment-amex.png"
              alt="American Express"
            />
          </div>

          <div className="payment-logo">
            <img
              src="/images/payment-visa.png"
              alt="Visa"
            />
          </div>

          <div className="payment-logo">
            <img
              src="/images/payment-applepay.png"
              alt="Apple Pay"
            />
          </div>

          <div className="payment-logo">
            <img
              src="/images/payment-googlepay.png"
              alt="Google Pay"
            />
          </div>

          <div className="payment-logo">
            <img
              src="/images/payment-stripe.png"
              alt="Stripe"
            />
          </div>

          <div className="payment-logo">
            <img
              src="/images/payment-paypal.png"
              alt="PayPal"
            />
          </div>

        </div>

        <div className="footer-credits">

          <span>Photography by Brush &amp;</span>

          <span>
            Website by AB Web Developers
          </span>

        </div>

      </div>

      {/* BACK TO TOP */}

      <button
        className="footer-back-top"
        onClick={scrollToTop}
        aria-label={t.backTop}
      >
        <ChevronUp />
      </button>

    </footer>
  );
}

export default Footer;