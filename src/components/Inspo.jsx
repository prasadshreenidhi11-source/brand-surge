import { useRef } from "react";
import { useLanguage } from "./language/LanguageContext";
import "./Inspo.css";

const posts = {
  en: [
    {
      image: "/images/inspo-1.png",
      date: "23rd Sep 2026",
      title: "Best Promotional Items for Trade Shows That Generate Leads",
    },
    {
      image: "/images/inspo-2.png",
      date: "23rd Sep 2026",
      title: "Corporate Christmas Gift Ideas for Clients and Staff",
    },
    {
      image: "/images/inspo-3.png",
      date: "12th Aug 2026",
      title: "How to Promote a Conference: 7 Strategies to Fill Seats",
    },
  ],

  hi: [
    {
      image: "/images/inspo-1.png",
      date: "23 सितम्बर 2026",
      title: "ट्रेड शो के लिए बेहतरीन प्रमोशनल आइटम जो लीड्स बढ़ाएं",
    },
    {
      image: "/images/inspo-2.png",
      date: "23 सितम्बर 2026",
      title: "क्लाइंट्स और स्टाफ के लिए कॉर्पोरेट क्रिसमस गिफ्ट आइडियाज़",
    },
    {
      image: "/images/inspo-3.png",
      date: "12 अगस्त 2026",
      title: "कॉन्फ्रेंस को प्रमोट करने के 7 तरीके और ज्यादा लोगों को जोड़ें",
    },
  ],

  kn: [
    {
      image: "/images/inspo-1.png",
      date: "23 ಸೆಪ್ಟೆಂಬರ್ 2026",
      title: "ಟ್ರೇಡ್ ಶೋಗಳಲ್ಲಿ ಲೀಡ್ಸ್ ಪಡೆಯಲು ಉತ್ತಮ ಪ್ರಚಾರ ಉತ್ಪನ್ನಗಳು",
    },
    {
      image: "/images/inspo-2.png",
      date: "23 ಸೆಪ್ಟೆಂಬರ್ 2026",
      title: "ಕ್ಲೈಂಟ್‌ಗಳು ಮತ್ತು ಸಿಬ್ಬಂದಿಗಾಗಿ ಕಾರ್ಪೊರೇಟ್ ಕ್ರಿಸ್ಮಸ್ ಉಡುಗೊರೆ ಐಡಿಯಾಗಳು",
    },
    {
      image: "/images/inspo-3.png",
      date: "12 ಆಗಸ್ಟ್ 2026",
      title: "ಕಾನ್ಫರೆನ್ಸ್ ಅನ್ನು ಪ್ರಚಾರ ಮಾಡಲು 7 ಉತ್ತಮ ತಂತ್ರಗಳು",
    },
  ],
};

const translations = {
  en: {
    heading: "Looking for inspo?",
    description:
      "Our blog shares practical tips and real examples to help you choose merch people actually keep.",
    viewAll: "View All Posts",
    readMore: "Read more",
    previous: "Previous posts",
    next: "Next posts",
  },

  hi: {
    heading: "प्रेरणा की तलाश है?",
    description:
      "हमारा ब्लॉग आपको ऐसे मर्च चुनने में मदद करने के लिए व्यावहारिक टिप्स और वास्तविक उदाहरण साझा करता है जिन्हें लोग वास्तव में इस्तेमाल करते हैं।",
    viewAll: "सभी पोस्ट देखें",
    readMore: "और पढ़ें",
    previous: "पिछली पोस्ट",
    next: "अगली पोस्ट",
  },

  kn: {
    heading: "ಸ್ಫೂರ್ತಿಗಾಗಿ ಹುಡುಕುತ್ತಿದ್ದೀರಾ?",
    description:
      "ಜನರು ನಿಜವಾಗಿಯೂ ಬಳಸುವ ಮರ್ಚ್ ಆಯ್ಕೆ ಮಾಡಲು ನಮ್ಮ ಬ್ಲಾಗ್ ಪ್ರಾಯೋಗಿಕ ಸಲಹೆಗಳು ಮತ್ತು ನೈಜ ಉದಾಹರಣೆಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳುತ್ತದೆ.",
    viewAll: "ಎಲ್ಲಾ ಪೋಸ್ಟ್‌ಗಳನ್ನು ನೋಡಿ",
    readMore: "ಇನ್ನಷ್ಟು ಓದಿ",
    previous: "ಹಿಂದಿನ ಪೋಸ್ಟ್‌ಗಳು",
    next: "ಮುಂದಿನ ಪೋಸ್ಟ್‌ಗಳು",
  },
};

function Inspo() {
  const sliderRef = useRef(null);

  const { language } = useLanguage();

  const t = translations[language] || translations.en;
  const currentPosts = posts[language] || posts.en;

  const scrollLeft = () => {
    sliderRef.current?.scrollBy({
      left: -420,
      behavior: "smooth",
    });
  };

  const scrollRight = () => {
    sliderRef.current?.scrollBy({
      left: 420,
      behavior: "smooth",
    });
  };

  return (
    <section className="inspo-section">

      <div className="inspo-header">

        <div>
          <h2>{t.heading}</h2>

          <p>
            {t.description}
          </p>
        </div>

        <a href="#" className="inspo-view-all">
          {t.viewAll}
        </a>

      </div>

      <div className="inspo-slider-wrap">

        <button
          className="inspo-arrow inspo-arrow-left"
          onClick={scrollLeft}
          aria-label={t.previous}
        >
          ←
        </button>

        <div
          className="inspo-slider"
          ref={sliderRef}
        >
          {currentPosts.map((post, index) => (
            <article
              className="inspo-card"
              key={index}
            >

              <div className="inspo-image-wrap">
                <img
                  src={post.image}
                  alt={post.title}
                />
              </div>

              <div className="inspo-content">

                <span className="inspo-date">
                  {post.date}
                </span>

                <h3>
                  {post.title}
                </h3>

                <a
                  href="#"
                  className="inspo-read-more"
                >
                  {t.readMore}
                  <span>→</span>
                </a>

              </div>

            </article>
          ))}
        </div>

        <button
          className="inspo-arrow inspo-arrow-right"
          onClick={scrollRight}
          aria-label={t.next}
        >
          →
        </button>

      </div>

    </section>
  );
}

export default Inspo;