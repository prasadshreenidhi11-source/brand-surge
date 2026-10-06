import { useEffect, useState } from "react";
import { useLanguage } from "./language/LanguageContext";
import "./Hero.css";

const slides = {
  en: [
    {
      image: "/images/hero1.png",
      tag: "BRAND SURGE",
      title: "MAKE YOUR BRAND",
      highlight: "STAND OUT",
      text: "Premium promotional products made for your brand.",
      button: "SHOP NOW",
    },
    {
      image: "/images/hero2.png",
      tag: "SHOP ECO",
      title: "PROMOTE YOUR BRAND",
      highlight: "THE ECO WAY",
      text: "Discover sustainable promotional products.",
      button: "SHOP ECO",
    },
    {
      image: "/images/hero3.png",
      tag: "SHOP EXPRESS",
      title: "NEED IT FAST?",
      highlight: "WE'VE GOT YOU",
      text: "Fast promotional products when you need them.",
      button: "SHOP EXPRESS",
    },
    {
      image: "/images/hero4.png",
      tag: "SHOP PREMIUM",
      title: "MAKE AN",
      highlight: "IMPRESSION",
      text: "Premium products designed to represent your brand.",
      button: "SHOP PREMIUM",
    },
    {
      image: "/images/hero5.png",
      tag: "BRANDED MERCH",
      title: "YOUR BRAND.",
      highlight: "YOUR STYLE.",
      text: "Create memorable branded merchandise.",
      button: "EXPLORE MERCH",
    },
    {
      image: "/images/hero6.png",
      tag: "BRAND SURGE",
      title: "LET'S GET YOUR",
      highlight: "BRAND NOTICED",
      text: "Find the perfect promotional products for your business.",
      button: "GET STARTED",
    },
  ],

  hi: [
    {
      image: "/images/hero1.png",
      tag: "ब्रांड सर्ज",
      title: "अपने ब्रांड को",
      highlight: "अलग पहचान दें",
      text: "आपके ब्रांड के लिए बनाए गए प्रीमियम प्रमोशनल प्रोडक्ट्स।",
      button: "अभी खरीदें",
    },
    {
      image: "/images/hero2.png",
      tag: "इको खरीदें",
      title: "अपने ब्रांड को बढ़ावा दें",
      highlight: "इको तरीके से",
      text: "सस्टेनेबल प्रमोशनल प्रोडक्ट्स की खोज करें।",
      button: "इको खरीदें",
    },
    {
      image: "/images/hero3.png",
      tag: "एक्सप्रेस खरीदें",
      title: "जल्दी चाहिए?",
      highlight: "हम आपके साथ हैं",
      text: "जब आपको जरूरत हो तब तेज़ प्रमोशनल प्रोडक्ट्स पाएं।",
      button: "एक्सप्रेस खरीदें",
    },
    {
      image: "/images/hero4.png",
      tag: "प्रीमियम खरीदें",
      title: "एक शानदार",
      highlight: "प्रभाव बनाएं",
      text: "आपके ब्रांड को खास दिखाने के लिए डिज़ाइन किए गए प्रीमियम प्रोडक्ट्स।",
      button: "प्रीमियम खरीदें",
    },
    {
      image: "/images/hero5.png",
      tag: "ब्रांडेड मर्च",
      title: "आपका ब्रांड।",
      highlight: "आपका स्टाइल।",
      text: "यादगार ब्रांडेड मर्चेंडाइज़ बनाएं।",
      button: "मर्च एक्सप्लोर करें",
    },
    {
      image: "/images/hero6.png",
      tag: "ब्रांड सर्ज",
      title: "अपने ब्रांड को",
      highlight: "पहचान दिलाएं",
      text: "अपने बिज़नेस के लिए सही प्रमोशनल प्रोडक्ट्स खोजें।",
      button: "शुरू करें",
    },
  ],

  kn: [
    {
      image: "/images/hero1.png",
      tag: "ಬ್ರ್ಯಾಂಡ್ ಸರ್ಜ್",
      title: "ನಿಮ್ಮ ಬ್ರ್ಯಾಂಡ್ ಅನ್ನು",
      highlight: "ಎದ್ದು ಕಾಣುವಂತೆ ಮಾಡಿ",
      text: "ನಿಮ್ಮ ಬ್ರ್ಯಾಂಡ್‌ಗಾಗಿ ತಯಾರಿಸಲಾದ ಪ್ರೀಮಿಯಂ ಪ್ರಚಾರ ಉತ್ಪನ್ನಗಳು.",
      button: "ಈಗ ಖರೀದಿಸಿ",
    },
    {
      image: "/images/hero2.png",
      tag: "ಇಕೋ ಖರೀದಿಸಿ",
      title: "ನಿಮ್ಮ ಬ್ರ್ಯಾಂಡ್ ಅನ್ನು ಪ್ರಚಾರ ಮಾಡಿ",
      highlight: "ಪರಿಸರ ಸ್ನೇಹಿ ರೀತಿಯಲ್ಲಿ",
      text: "ಸುಸ್ಥಿರ ಪ್ರಚಾರ ಉತ್ಪನ್ನಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.",
      button: "ಇಕೋ ಖರೀದಿಸಿ",
    },
    {
      image: "/images/hero3.png",
      tag: "ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಖರೀದಿಸಿ",
      title: "ಬೇಗ ಬೇಕೇ?",
      highlight: "ನಾವು ನಿಮ್ಮೊಂದಿಗಿದ್ದೇವೆ",
      text: "ನಿಮಗೆ ಅಗತ್ಯವಿರುವಾಗ ವೇಗವಾಗಿ ಪ್ರಚಾರ ಉತ್ಪನ್ನಗಳನ್ನು ಪಡೆಯಿರಿ.",
      button: "ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಖರೀದಿಸಿ",
    },
    {
      image: "/images/hero4.png",
      tag: "ಪ್ರೀಮಿಯಂ ಖರೀದಿಸಿ",
      title: "ಒಂದು ಉತ್ತಮ",
      highlight: "ಪ್ರಭಾವ ಮೂಡಿಸಿ",
      text: "ನಿಮ್ಮ ಬ್ರ್ಯಾಂಡ್ ಅನ್ನು ಪ್ರತಿನಿಧಿಸಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾದ ಪ್ರೀಮಿಯಂ ಉತ್ಪನ್ನಗಳು.",
      button: "ಪ್ರೀಮಿಯಂ ಖರೀದಿಸಿ",
    },
    {
      image: "/images/hero5.png",
      tag: "ಬ್ರ್ಯಾಂಡೆಡ್ ಮರ್ಚ್",
      title: "ನಿಮ್ಮ ಬ್ರ್ಯಾಂಡ್.",
      highlight: "ನಿಮ್ಮ ಶೈಲಿ.",
      text: "ನೆನಪಿನಲ್ಲಿ ಉಳಿಯುವ ಬ್ರ್ಯಾಂಡೆಡ್ ಮರ್ಚೆಂಡೈಸ್ ರಚಿಸಿ.",
      button: "ಮರ್ಚ್ ಅನ್ವೇಷಿಸಿ",
    },
    {
      image: "/images/hero6.png",
      tag: "ಬ್ರ್ಯಾಂಡ್ ಸರ್ಜ್",
      title: "ನಿಮ್ಮ ಬ್ರ್ಯಾಂಡ್‌ಗೆ",
      highlight: "ಹೆಚ್ಚಿನ ಗುರುತು ನೀಡಿ",
      text: "ನಿಮ್ಮ ವ್ಯವಹಾರಕ್ಕಾಗಿ ಪರಿಪೂರ್ಣ ಪ್ರಚಾರ ಉತ್ಪನ್ನಗಳನ್ನು ಹುಡುಕಿ.",
      button: "ಪ್ರಾರಂಭಿಸಿ",
    },
  ],
};

function Hero() {
  const { language } = useLanguage();

  const [currentSlide, setCurrentSlide] = useState(0);

  const currentSlides = slides[language] || slides.en;
  const slide = currentSlides[currentSlide];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % currentSlides.length);
    }, 6000);

    return () => clearInterval(timer);
  }, [language, currentSlides.length]);

  const nextSlide = () => {
    setCurrentSlide(
      (prev) => (prev + 1) % currentSlides.length
    );
  };

  const previousSlide = () => {
    setCurrentSlide(
      (prev) =>
        (prev - 1 + currentSlides.length) %
        currentSlides.length
    );
  };

  return (
    <section className="hero-section">

      <div className="hero-slider">

        {/* IMAGE */}
        <div className="hero-image">
          <img
            key={currentSlide}
            src={slide.image}
            alt=""
          />
        </div>

        {/* CONTENT */}
        <div
          className="hero-content"
          key={`${language}-${currentSlide}`}
        >

          <span className="hero-tag">
            {slide.tag}
          </span>

          <h1>
            {slide.title}
            <br />
            <span>{slide.highlight}</span>
          </h1>

          <p>
            {slide.text}
          </p>

          <button className="hero-button">
            {slide.button}
            <span>→</span>
          </button>

        </div>

        {/* LEFT ARROW */}
        <button
          className="hero-arrow hero-arrow-left"
          onClick={previousSlide}
          aria-label="Previous slide"
        >
          ←
        </button>

        {/* RIGHT ARROW */}
        <button
          className="hero-arrow hero-arrow-right"
          onClick={nextSlide}
          aria-label="Next slide"
        >
          →
        </button>

        {/* DOTS */}
        <div className="hero-dots">
          {currentSlides.map((_, index) => (
            <button
              key={index}
              className={`hero-dot ${
                currentSlide === index ? "active" : ""
              }`}
              onClick={() => setCurrentSlide(index)}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>

      </div>

    </section>
  );
}

export default Hero;