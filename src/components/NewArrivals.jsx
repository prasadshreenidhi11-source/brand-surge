import { useRef } from "react";
import { useLanguage } from "./language/LanguageContext";
import "./NewArrivals.css";

const products = [
  {
    name: "New Arrival Product 1",
    price: "$00.00",
    image: "/images/arrival-1.png",
    hoverImage: "/images/arrival-1-hover.png",
  },
  {
    name: "New Arrival Product 2",
    price: "$00.00",
    image: "/images/arrival-2.png",
    hoverImage: "/images/arrival-2-hover.png",
  },
  {
    name: "New Arrival Product 3",
    price: "$00.00",
    image: "/images/arrival-3.png",
    hoverImage: "/images/arrival-3-hover.png",
  },
  {
    name: "New Arrival Product 4",
    price: "$00.00",
    image: "/images/arrival-4.png",
    hoverImage: "/images/arrival-4-hover.png",
  },
  {
    name: "New Arrival Product 5",
    price: "$00.00",
    image: "/images/arrival-5.png",
    hoverImage: "/images/arrival-5-hover.png",
  },
  {
    name: "New Arrival Product 6",
    price: "$00.00",
    image: "/images/arrival-6.png",
    hoverImage: "/images/arrival-6-hover.png",
  },
];

const translations = {
  en: {
    heading: "New Arrivals",
    description: "Fresh merch, hot off the press.",
    shopAll: "Shop all",
    previous: "Previous products",
    next: "Next products",
  },

  hi: {
    heading: "नए प्रोडक्ट्स",
    description: "नए और शानदार मर्च, अभी उपलब्ध हैं।",
    shopAll: "सभी देखें",
    previous: "पिछले प्रोडक्ट्स",
    next: "अगले प्रोडक्ट्स",
  },

  kn: {
    heading: "ಹೊಸ ಆಗಮನಗಳು",
    description: "ಹೊಸದಾಗಿ ಬಂದಿರುವ ಅತ್ಯುತ್ತಮ ಮರ್ಚ್.",
    shopAll: "ಎಲ್ಲವನ್ನೂ ನೋಡಿ",
    previous: "ಹಿಂದಿನ ಉತ್ಪನ್ನಗಳು",
    next: "ಮುಂದಿನ ಉತ್ಪನ್ನಗಳು",
  },
};

function NewArrivals() {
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
    <section className="new-arrivals-section">

      <div className="new-arrivals-header">

        <div>
          <h2>{t.heading}</h2>

          <p>{t.description}</p>
        </div>

        <a href="#" className="new-arrivals-shop">
          {t.shopAll}
        </a>

      </div>

      <div className="new-arrivals-slider-wrap">

        <button
          className="new-arrivals-arrow new-arrivals-arrow-left"
          onClick={scrollLeft}
          aria-label={t.previous}
        >
          ←
        </button>

        <div
          className="new-arrivals-slider"
          ref={sliderRef}
        >
          {products.map((product, index) => (
            <article
              className="new-arrival-card"
              key={index}
            >

              <div className="new-arrival-image-wrap">

                <img
                  src={product.image}
                  alt={product.name}
                  className="new-arrival-image normal-image"
                />

                <img
                  src={product.hoverImage}
                  alt=""
                  className="new-arrival-image hover-image"
                />

              </div>

              <div className="new-arrival-info">

                <h3>{product.name}</h3>

                <p>{product.price}</p>

              </div>

            </article>
          ))}
        </div>

        <button
          className="new-arrivals-arrow new-arrivals-arrow-right"
          onClick={scrollRight}
          aria-label={t.next}
        >
          →
        </button>

      </div>

    </section>
  );
}

export default NewArrivals;