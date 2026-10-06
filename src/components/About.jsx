import { useLanguage } from "./language/LanguageContext";
import "./About.css";

const translations = {
  en: {
    label: "ABOUT BRAND SURGE",
    title: "Where good merch earns its keep",
    paragraph1:
      "Good merch has legs. It travels, gets borrowed, sparks conversations and quietly keeps your brand in the right places for months. But ordering it? That's usually the bit people dread – too many options, too much back-and-forth and no clue if it'll land in time.",
    paragraph2:
      "We cut all that out. Brand Surge helps you pick products people will actually use, gets them branded right and delivers them without the stress, so your merch does its job and then some.",
    button: "More About Brand Surge",
    imageAlt:
      "Brand Surge team working on promotional merchandise",
  },

  hi: {
    label: "ब्रांड सर्ज के बारे में",
    title: "जहाँ अच्छा मर्च अपना काम करता है",
    paragraph1:
      "अच्छा मर्च बहुत आगे तक जाता है। यह लोगों के साथ घूमता है, उधार लिया जाता है, बातचीत शुरू करता है और महीनों तक आपके ब्रांड को सही जगहों पर बनाए रखता है। लेकिन इसे ऑर्डर करना? आमतौर पर यही हिस्सा लोगों को परेशान करता है – बहुत सारे विकल्प, बहुत ज्यादा बातचीत और यह पता नहीं कि समय पर डिलीवरी होगी या नहीं।",
    paragraph2:
      "हमने यह सब आसान कर दिया है। Brand Surge आपको ऐसे प्रोडक्ट चुनने में मदद करता है जिन्हें लोग वास्तव में इस्तेमाल करेंगे, उन्हें सही तरीके से ब्रांड करता है और बिना किसी तनाव के डिलीवर करता है, ताकि आपका मर्च अपना काम करे और उससे भी आगे जाए।",
    button: "Brand Surge के बारे में और जानें",
    imageAlt:
      "प्रमोशनल मर्चेंडाइज पर काम करती Brand Surge टीम",
  },

  kn: {
    label: "ಬ್ರ್ಯಾಂಡ್ ಸರ್ಜ್ ಬಗ್ಗೆ",
    title: "ಉತ್ತಮ ಮರ್ಚ್ ತನ್ನ ಮೌಲ್ಯವನ್ನು ತೋರಿಸುವ ಸ್ಥಳ",
    paragraph1:
      "ಉತ್ತಮ ಮರ್ಚ್ ಬಹಳ ದೂರ ಹೋಗುತ್ತದೆ. ಅದು ಜನರೊಂದಿಗೆ ಪ್ರಯಾಣಿಸುತ್ತದೆ, ಸಾಲವಾಗಿ ಪಡೆಯಲ್ಪಡುತ್ತದೆ, ಸಂಭಾಷಣೆಗಳನ್ನು ಪ್ರಾರಂಭಿಸುತ್ತದೆ ಮತ್ತು ತಿಂಗಳುಗಳ ಕಾಲ ನಿಮ್ಮ ಬ್ರ್ಯಾಂಡ್ ಅನ್ನು ಸರಿಯಾದ ಸ್ಥಳಗಳಲ್ಲಿ ನೆನಪಿನಲ್ಲಿ ಇಡುತ್ತದೆ. ಆದರೆ ಅದನ್ನು ಆರ್ಡರ್ ಮಾಡುವುದು? ಸಾಮಾನ್ಯವಾಗಿ ಇದೇ ಭಾಗ ಜನರಿಗೆ ಕಷ್ಟವಾಗುತ್ತದೆ – ಹಲವಾರು ಆಯ್ಕೆಗಳು, ಹೆಚ್ಚು ಸಂವಹನ ಮತ್ತು ಸಮಯಕ್ಕೆ ತಲುಪುತ್ತದೆಯೇ ಎಂಬ ಗೊಂದಲ.",
    paragraph2:
      "ನಾವು ಇದನ್ನೆಲ್ಲ ಸರಳಗೊಳಿಸಿದ್ದೇವೆ. Brand Surge ಜನರು ನಿಜವಾಗಿಯೂ ಬಳಸುವ ಉತ್ಪನ್ನಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ಸಹಾಯ ಮಾಡುತ್ತದೆ, ಅವುಗಳಿಗೆ ಸರಿಯಾದ ಬ್ರ್ಯಾಂಡಿಂಗ್ ಮಾಡುತ್ತದೆ ಮತ್ತು ಯಾವುದೇ ಒತ್ತಡವಿಲ್ಲದೆ ತಲುಪಿಸುತ್ತದೆ, ಹೀಗಾಗಿ ನಿಮ್ಮ ಮರ್ಚ್ ತನ್ನ ಕೆಲಸವನ್ನು ಮಾಡುತ್ತದೆ ಮತ್ತು ಇನ್ನಷ್ಟು ಪರಿಣಾಮ ಬೀರುತ್ತದೆ.",
    button: "Brand Surge ಬಗ್ಗೆ ಇನ್ನಷ್ಟು",
    imageAlt:
      "ಪ್ರಚಾರಾತ್ಮಕ ಮರ್ಚೆಂಡೈಸ್ ಮೇಲೆ ಕೆಲಸ ಮಾಡುತ್ತಿರುವ Brand Surge ತಂಡ",
  },
};

function About() {
  const { language } = useLanguage();

  const t = translations[language] || translations.en;

  return (
    <section className="about-section">
      <div className="about-container">

        {/* IMAGE */}
        <div className="about-image-wrap">
          <img
            src="/images/about-brand-surge.png"
            alt={t.imageAlt}
            className="about-image"
          />
        </div>

        {/* CONTENT */}
        <div className="about-content">
          <span className="about-label">
            {t.label}
          </span>

          <h2>{t.title}</h2>

          <p>
            {t.paragraph1}
          </p>

          <p>
            {t.paragraph2}
          </p>

          <a
            href="#"
            className="about-button"
          >
            {t.button}
            <span>→</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default About;