import { useLanguage } from "./language/LanguageContext";
import "./CTA.css";

const translations = {
  en: {
    label: "LET'S GET STARTED",
    title: "Ready to Choose the Right Promotional Products?",
    description:
      "Have a look through our full promotional products range or get in touch for a quote if you'd rather talk through what suits your business.",
    shop: "Shop Promotional Products",
    contact: "Get in Touch",
  },

  hi: {
    label: "शुरू करते हैं",
    title: "सही प्रमोशनल प्रोडक्ट्स चुनने के लिए तैयार हैं?",
    description:
      "हमारी पूरी प्रमोशनल प्रोडक्ट रेंज देखें या अपने बिज़नेस के लिए सही विकल्पों पर बात करने के लिए कोटेशन हेतु हमसे संपर्क करें।",
    shop: "प्रमोशनल प्रोडक्ट्स खरीदें",
    contact: "संपर्क करें",
  },

  kn: {
    label: "ಪ್ರಾರಂಭಿಸೋಣ",
    title: "ಸರಿಯಾದ ಪ್ರಚಾರ ಉತ್ಪನ್ನಗಳನ್ನು ಆಯ್ಕೆ ಮಾಡಲು ಸಿದ್ಧರಿದ್ದೀರಾ?",
    description:
      "ನಮ್ಮ ಸಂಪೂರ್ಣ ಪ್ರಚಾರ ಉತ್ಪನ್ನಗಳ ಶ್ರೇಣಿಯನ್ನು ನೋಡಿ ಅಥವಾ ನಿಮ್ಮ ವ್ಯವಹಾರಕ್ಕೆ ಸೂಕ್ತವಾದ ಆಯ್ಕೆಗಳ ಕುರಿತು ಮಾತನಾಡಲು ಕೋಟೇಶನ್‌ಗಾಗಿ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.",
    shop: "ಪ್ರಚಾರ ಉತ್ಪನ್ನಗಳನ್ನು ಖರೀದಿಸಿ",
    contact: "ಸಂಪರ್ಕಿಸಿ",
  },
};

function CTA() {
  const { language } = useLanguage();

  const t = translations[language] || translations.en;

  return (
    <section className="cta-section">
      <div className="cta-content">

        <span className="cta-label">
          {t.label}
        </span>

        <h2>{t.title}</h2>

        <p>
          {t.description}
        </p>

        <div className="cta-actions">

          <a
            href="#"
            className="cta-button cta-button-primary"
          >
            {t.shop}
            <span>→</span>
          </a>

          <a
            href="#"
            className="cta-button cta-button-secondary"
          >
            {t.contact}
            <span>→</span>
          </a>

        </div>

      </div>
    </section>
  );
}

export default CTA;