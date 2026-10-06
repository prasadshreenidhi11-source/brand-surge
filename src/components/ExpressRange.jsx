import { useRef } from "react";
import { useLanguage } from "./language/LanguageContext";
import "./ExpressRange.css";

const products = {
  en: [
    {
      image: "/images/express-1.png",
      title: "Express Drink Bottles",
    },
    {
      image: "/images/express-2.png",
      title: "Express Pens",
    },
    {
      image: "/images/express-3.png",
      title: "Express Bags",
    },
    {
      image: "/images/express-4.png",
      title: "Express Notebooks",
    },
    {
      image: "/images/express-5.png",
      title: "Express Promotional Products",
    },
    {
      image: "/images/express-6.png",
      title: "Express Promotional Products",
    },
  ],

  hi: [
    {
      image: "/images/express-1.png",
      title: "एक्सप्रेस ड्रिंक बोतलें",
    },
    {
      image: "/images/express-2.png",
      title: "एक्सप्रेस पेन",
    },
    {
      image: "/images/express-3.png",
      title: "एक्सप्रेस बैग",
    },
    {
      image: "/images/express-4.png",
      title: "एक्सप्रेस नोटबुक",
    },
    {
      image: "/images/express-5.png",
      title: "एक्सप्रेस प्रमोशनल प्रोडक्ट्स",
    },
    {
      image: "/images/express-6.png",
      title: "एक्सप्रेस प्रमोशनल प्रोडक्ट्स",
    },
  ],

  kn: [
    {
      image: "/images/express-1.png",
      title: "ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಡ್ರಿಂಕ್ ಬಾಟಲಿಗಳು",
    },
    {
      image: "/images/express-2.png",
      title: "ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಪೆನ್‌ಗಳು",
    },
    {
      image: "/images/express-3.png",
      title: "ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಬ್ಯಾಗ್‌ಗಳು",
    },
    {
      image: "/images/express-4.png",
      title: "ಎಕ್ಸ್‌ಪ್ರೆಸ್ ನೋಟ್‌ಬುಕ್‌ಗಳು",
    },
    {
      image: "/images/express-5.png",
      title: "ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಪ್ರಚಾರ ಉತ್ಪನ್ನಗಳು",
    },
    {
      image: "/images/express-6.png",
      title: "ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಪ್ರಚಾರ ಉತ್ಪನ್ನಗಳು",
    },
  ],
};

const translations = {
  en: {
    heading: "Express Range",
    description: "Because deadlines don't wait.",
    shopAll: "Shop all",
    previous: "Previous products",
    next: "Next products",
  },

  hi: {
    heading: "एक्सप्रेस रेंज",
    description: "क्योंकि डेडलाइन इंतज़ार नहीं करती।",
    shopAll: "सभी खरीदें",
    previous: "पिछले प्रोडक्ट्स",
    next: "अगले प्रोडक्ट्स",
  },

  kn: {
    heading: "ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಶ್ರೇಣಿ",
    description: "ಏಕೆಂದರೆ ಡೆಡ್‌ಲೈನ್‌ಗಳು ಕಾಯುವುದಿಲ್ಲ.",
    shopAll: "ಎಲ್ಲವನ್ನೂ ಖರೀದಿಸಿ",
    previous: "ಹಿಂದಿನ ಉತ್ಪನ್ನಗಳು",
    next: "ಮುಂದಿನ ಉತ್ಪನ್ನಗಳು",
  },
};

function ExpressRange() {
  const { language } = useLanguage();

  const sliderRef = useRef(null);

  const t = translations[language] || translations.en;
  const currentProducts = products[language] || products.en;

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
    <section className="express-range-section">

      <div className="express-range-header">

        <div>
          <h2>{t.heading}</h2>
          <p>{t.description}</p>
        </div>

        <a
          href="#"
          className="express-range-shop"
        >
          {t.shopAll}
        </a>

      </div>

      <div className="express-range-slider-wrap">

        <button
          className="express-range-arrow express-range-arrow-left"
          onClick={scrollLeft}
          aria-label={t.previous}
        >
          ←
        </button>

        <div
          className="express-range-slider"
          ref={sliderRef}
        >
          {currentProducts.map((product, index) => (

            <article
              className="express-range-card"
              key={index}
            >

              <div className="express-range-image-wrap">

                <img
                  src={product.image}
                  alt={product.title}
                />

                <div className="express-range-overlay">

                  <span>{product.title}</span>

                  <span className="express-range-overlay-arrow">
                    →
                  </span>

                </div>

              </div>

            </article>

          ))}
        </div>

        <button
          className="express-range-arrow express-range-arrow-right"
          onClick={scrollRight}
          aria-label={t.next}
        >
          →
        </button>

      </div>

    </section>
  );
}

export default ExpressRange;