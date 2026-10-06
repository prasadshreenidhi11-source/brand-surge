import { useRef } from "react";
import { useLanguage } from "./language/LanguageContext";
import "./Brands.css";

const translations = {
  en: {
    heading: "Shop by brand",
    previous: "Previous brands",
    next: "Next brands",
  },

  hi: {
    heading: "ब्रांड के अनुसार खरीदें",
    previous: "पिछले ब्रांड",
    next: "अगले ब्रांड",
  },

  kn: {
    heading: "ಬ್ರ್ಯಾಂಡ್ ಮೂಲಕ ಖರೀದಿಸಿ",
    previous: "ಹಿಂದಿನ ಬ್ರ್ಯಾಂಡ್‌ಗಳು",
    next: "ಮುಂದಿನ ಬ್ರ್ಯಾಂಡ್‌ಗಳು",
  },
};

const brands = [
  {
    name: "Stormtech",
    image: "/images/brand-stormtech.png",
  },
  {
    name: "AS Colour",
    image: "/images/brand-as-colour.png",
  },
  {
    name: "Biz Collection",
    image: "/images/brand-biz-collection.png",
  },
  {
    name: "Winning Spirit",
    image: "/images/brand-winning-spirit.png",
  },
  {
    name: "Syzmik",
    image: "/images/brand-syzmik.png",
  },
  {
    name: "Benchmark",
    image: "/images/brand-benchmark.png",
  },
  {
    name: "Camelbak",
    image: "/images/brand-camelbak.png",
  },
];

function Brands() {
  const { language } = useLanguage();

  const sliderRef = useRef(null);

  const t = translations[language] || translations.en;

  const scrollLeft = () => {
    sliderRef.current?.scrollBy({
      left: -500,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current?.scrollBy({
      left: 500,
      behavior: "smooth",
    });
  };

  return (
    <section className="brands-section">

      <div className="brands-header">
        <h2>{t.heading}</h2>
      </div>

      <div className="brands-slider-wrap">

        <button
          className="brands-arrow brands-arrow-left"
          onClick={scrollLeft}
          aria-label={t.previous}
        >
          ←
        </button>

        <div
          className="brands-slider"
          ref={sliderRef}
        >
          {brands.map((brand, index) => (
            <a
              href="#"
              className="brand-card"
              key={index}
            >
              <div className="brand-image-wrap">
                <img
                  src={brand.image}
                  alt={brand.name}
                />
              </div>

              <span>{brand.name}</span>
            </a>
          ))}
        </div>

        <button
          className="brands-arrow brands-arrow-right"
          onClick={scrollRight}
          aria-label={t.next}
        >
          →
        </button>

      </div>

    </section>
  );
}

export default Brands;