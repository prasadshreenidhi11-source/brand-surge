import { useLanguage } from "./language/LanguageContext";
import "./CustomMerch.css";

const translations = {
  en: {
    title: "Can't find what you're looking for?",
    description:
      "Some ideas don't fit in a catalogue. Whether it's sourcing a niche item or creating custom promotional products from scratch, our team can make it happen.",
    button: "Get in Touch",
    imageAlt: "Team member reviewing custom merchandise options",
  },

  hi: {
    title: "जो आप ढूंढ रहे हैं वह नहीं मिल रहा?",
    description:
      "कुछ आइडिया कैटलॉग में फिट नहीं होते। चाहे आपको कोई खास प्रोडक्ट चाहिए या बिल्कुल शुरुआत से कस्टम प्रमोशनल प्रोडक्ट बनाना हो, हमारी टीम इसे आपके लिए संभव बना सकती है।",
    button: "संपर्क करें",
    imageAlt: "कस्टम मर्चेंडाइज विकल्पों की समीक्षा करते टीम सदस्य",
  },

  kn: {
    title: "ನೀವು ಹುಡುಕುತ್ತಿರುವುದು ಸಿಗುತ್ತಿಲ್ಲವೇ?",
    description:
      "ಕೆಲವು ಆಲೋಚನೆಗಳು ಕ್ಯಾಟಲಾಗ್‌ನಲ್ಲಿ ಹೊಂದಿಕೆಯಾಗುವುದಿಲ್ಲ. ನಿಮಗೆ ವಿಶೇಷವಾದ ಉತ್ಪನ್ನವನ್ನು ಹುಡುಕಬೇಕಾಗಿದ್ದರೂ ಅಥವಾ ಆರಂಭದಿಂದಲೇ ಕಸ್ಟಮ್ ಪ್ರಚಾರ ಉತ್ಪನ್ನಗಳನ್ನು ರಚಿಸಬೇಕಾಗಿದ್ದರೂ, ನಮ್ಮ ತಂಡ ಅದನ್ನು ಸಾಧ್ಯವಾಗಿಸುತ್ತದೆ.",
    button: "ಸಂಪರ್ಕಿಸಿ",
    imageAlt: "ಕಸ್ಟಮ್ ಮರ್ಚೆಂಡೈಸ್ ಆಯ್ಕೆಗಳನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿರುವ ತಂಡದ ಸದಸ್ಯ",
  },
};

function CustomMerch() {
  const { language } = useLanguage();

  const t = translations[language] || translations.en;

  return (
    <section className="custom-merch-section">

      <div className="custom-merch-image">
        <img
          src="/images/custom-merch.png"
          alt={t.imageAlt}
        />
      </div>

      <div className="custom-merch-content">

        <h2>{t.title}</h2>

        <p>
          {t.description}
        </p>

        <a
          href="#"
          className="custom-merch-button"
        >
          {t.button}
          <span>→</span>
        </a>

      </div>

    </section>
  );
}

export default CustomMerch;