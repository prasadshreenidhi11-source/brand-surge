import { useRef } from "react";
import { useLanguage } from "./language/LanguageContext";
import "./PremiumRange.css";

const products = [
  {
    image: "/images/premium-1.png",
    name: "Premium Drink Bottle",
    price: "$00.00",
  },
  {
    image: "/images/premium-2.png",
    name: "Premium Polo Shirt",
    price: "$00.00",
  },
  {
    image: "/images/premium-3.png",
    name: "Premium Corporate Gift",
    price: "$00.00",
  },
  {
    image: "/images/premium-4.png",
    name: "Premium Tech & Gadget",
    price: "$00.00",
  },
  {
    image: "/images/premium-5.png",
    name: "Premium Branded Merchandise",
    price: "$00.00",
  },
  {
    image: "/images/premium-6.png",
    name: "Premium Promotional Gift",
    price: "$00.00",
  },
];

const translations = {
  en: {
    heading: "Premium Range",
    description: "Corporate merchandise that earns respect.",
    shopAll: "Shop all",
    viewProduct: "View Product",
    previous: "Previous products",
    next: "Next products",
  },

  hi: {
    heading: "प्रीमियम रेंज",
    description: "कॉर्पोरेट मर्चेंडाइज जो सम्मान दिलाए।",
    shopAll: "सभी देखें",
    viewProduct: "प्रोडक्ट देखें",
    previous: "पिछले प्रोडक्ट्स",
    next: "अगले प्रोडक्ट्स",
  },

  kn: {
    heading: "ಪ್ರೀಮಿಯಂ ಶ್ರೇಣಿ",
    description: "ಗೌರವವನ್ನು ಗಳಿಸುವ ಕಾರ್ಪೊರೇಟ್ ಮರ್ಚೆಂಡೈಸ್.",
    shopAll: "ಎಲ್ಲವನ್ನೂ ನೋಡಿ",
    viewProduct: "ಉತ್ಪನ್ನವನ್ನು ನೋಡಿ",
    previous: "ಹಿಂದಿನ ಉತ್ಪನ್ನಗಳು",
    next: "ಮುಂದಿನ ಉತ್ಪನ್ನಗಳು",
  },
};

function PremiumRange() {
  const sliderRef = useRef(null);

  const { language } = useLanguage();

  const t = translations[language] || translations.en;

  const scrollLeft = () => {
    sliderRef.current?.scrollBy({
      left: -360,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current?.scrollBy({
      left: 360,
      behavior: "smooth",
    });
  };

  return (
    <section className="premium-range-section">

      <div className="premium-range-header">

        <div>
          <h2>{t.heading}</h2>

          <p>{t.description}</p>
        </div>

        <a href="#" className="premium-range-shop">
          {t.shopAll}
        </a>

      </div>

      <div className="premium-range-slider-wrap">

        <button
          className="premium-range-arrow premium-range-arrow-left"
          onClick={scrollLeft}
          aria-label={t.previous}
        >
          ←
        </button>

        <div
          className="premium-range-slider"
          ref={sliderRef}
        >
          {products.map((product, index) => (
            <article
              className="premium-range-card"
              key={index}
            >

              <div className="premium-range-image-wrap">

                <img
                  src={product.image}
                  alt={product.name}
                />

                <div className="premium-range-overlay">

                  <span>{t.viewProduct}</span>

                  <span className="premium-range-overlay-arrow">
                    →
                  </span>

                </div>

              </div>

              <div className="premium-range-info">

                <h3>{product.name}</h3>

                <p>{product.price}</p>

              </div>

            </article>
          ))}
        </div>

        <button
          className="premium-range-arrow premium-range-arrow-right"
          onClick={scrollRight}
          aria-label={t.next}
        >
          →
        </button>

      </div>

    </section>
  );
}

export default PremiumRange;