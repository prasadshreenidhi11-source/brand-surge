import { useLanguage } from "./language/LanguageContext";
import "./Ranges.css";

const ranges = {
  en: [
    {
      className: "range-express",
      image: "/images/range-express.png",
      title: "Fast-track your brand",
      description:
        "Need it yesterday? Our express promotional products range gets you out of a bind with 24-hour and 3-day turnaround options.",
      button: "Shop Express",
      links: [
        "Express Drink Bottles",
        "Express Pens",
        "Express Bags",
        "Express Notebooks",
      ],
    },
    {
      className: "range-premium",
      image: "/images/range-premium.png",
      title: "Make an impression",
      description:
        "Some moments call for more than the standard mug. Our premium promotional products feature brands like CamelBak, Cross and Titleist.",
      button: "Browse Premium",
      links: [
        "Premium Drink Bottles",
        "Premium Polo Shirts",
        "Premium Gifts",
        "Premium Tech & Gadgets",
      ],
    },
    {
      className: "range-eco",
      image: "/images/range-eco.png",
      title: "Respect the planet",
      description:
        "Discover eco-friendly promotional products made from sustainable materials like bamboo, recycled cotton, cork and other natural materials.",
      button: "Explore Eco",
      links: [
        "Eco Shopping & Tote Bags",
        "Eco-Friendly Drink Bottles",
        "Eco Polo Shirts",
        "Eco Notebooks",
      ],
    },
  ],

  hi: [
    {
      className: "range-express",
      image: "/images/range-express.png",
      title: "अपने ब्रांड को तेज़ी से आगे बढ़ाएं",
      description:
        "कल ही चाहिए? हमारी एक्सप्रेस प्रमोशनल प्रोडक्ट रेंज 24 घंटे और 3 दिन के टर्नअराउंड विकल्पों के साथ आपकी जल्दी की जरूरत पूरी करती है।",
      button: "एक्सप्रेस खरीदें",
      links: [
        "एक्सप्रेस ड्रिंक बोतलें",
        "एक्सप्रेस पेन",
        "एक्सप्रेस बैग",
        "एक्सप्रेस नोटबुक",
      ],
    },
    {
      className: "range-premium",
      image: "/images/range-premium.png",
      title: "एक शानदार प्रभाव बनाएं",
      description:
        "कुछ मौकों पर सामान्य मग से ज्यादा की जरूरत होती है। हमारी प्रीमियम प्रमोशनल रेंज में CamelBak, Cross और Titleist जैसे ब्रांड शामिल हैं।",
      button: "प्रीमियम देखें",
      links: [
        "प्रीमियम ड्रिंक बोतलें",
        "प्रीमियम पोलो शर्ट",
        "प्रीमियम गिफ्ट्स",
        "प्रीमियम टेक और गैजेट्स",
      ],
    },
    {
      className: "range-eco",
      image: "/images/range-eco.png",
      title: "धरती का सम्मान करें",
      description:
        "बांस, रिसाइकल्ड कॉटन, कॉर्क और अन्य प्राकृतिक सामग्रियों से बने पर्यावरण के अनुकूल प्रमोशनल प्रोडक्ट्स खोजें।",
      button: "इको देखें",
      links: [
        "इको शॉपिंग और टोट बैग",
        "इको-फ्रेंडली ड्रिंक बोतलें",
        "इको पोलो शर्ट",
        "इको नोटबुक",
      ],
    },
  ],

  kn: [
    {
      className: "range-express",
      image: "/images/range-express.png",
      title: "ನಿಮ್ಮ ಬ್ರ್ಯಾಂಡ್ ಅನ್ನು ವೇಗವಾಗಿ ಬೆಳೆಸಿ",
      description:
        "ನಿನ್ನೆ ಬೇಕಿತ್ತೇ? ನಮ್ಮ ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಪ್ರಚಾರ ಉತ್ಪನ್ನಗಳ ಶ್ರೇಣಿಯು 24 ಗಂಟೆ ಮತ್ತು 3 ದಿನಗಳ ವೇಗದ ಉತ್ಪಾದನಾ ಆಯ್ಕೆಗಳೊಂದಿಗೆ ನಿಮ್ಮ ತುರ್ತು ಅಗತ್ಯವನ್ನು ಪೂರೈಸುತ್ತದೆ.",
      button: "ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಖರೀದಿಸಿ",
      links: [
        "ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಡ್ರಿಂಕ್ ಬಾಟಲಿಗಳು",
        "ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಪೆನ್‌ಗಳು",
        "ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಬ್ಯಾಗ್‌ಗಳು",
        "ಎಕ್ಸ್‌ಪ್ರೆಸ್ ನೋಟ್‌ಬುಕ್‌ಗಳು",
      ],
    },
    {
      className: "range-premium",
      image: "/images/range-premium.png",
      title: "ಉತ್ತಮ ಪ್ರಭಾವ ಮೂಡಿಸಿ",
      description:
        "ಕೆಲವು ಸಂದರ್ಭಗಳಲ್ಲಿ ಸಾಮಾನ್ಯ ಮಗ್‌ಗಿಂತ ಹೆಚ್ಚಿನದನ್ನು ಬಯಸುತ್ತಾರೆ. ನಮ್ಮ ಪ್ರೀಮಿಯಂ ಪ್ರಚಾರ ಉತ್ಪನ್ನಗಳಲ್ಲಿ CamelBak, Cross ಮತ್ತು Titleist ನಂತಹ ಬ್ರ್ಯಾಂಡ್‌ಗಳಿವೆ.",
      button: "ಪ್ರೀಮಿಯಂ ನೋಡಿ",
      links: [
        "ಪ್ರೀಮಿಯಂ ಡ್ರಿಂಕ್ ಬಾಟಲಿಗಳು",
        "ಪ್ರೀಮಿಯಂ ಪೋಲೋ ಶರ್ಟ್‌ಗಳು",
        "ಪ್ರೀಮಿಯಂ ಉಡುಗೊರೆಗಳು",
        "ಪ್ರೀಮಿಯಂ ಟೆಕ್ ಮತ್ತು ಗ್ಯಾಜೆಟ್‌ಗಳು",
      ],
    },
    {
      className: "range-eco",
      image: "/images/range-eco.png",
      title: "ಭೂಮಿಯನ್ನು ಗೌರವಿಸಿ",
      description:
        "ಬಿದಿರು, ಮರುಬಳಕೆಯ ಹತ್ತಿ, ಕಾರ್ಕ್ ಮತ್ತು ಇತರ ನೈಸರ್ಗಿಕ ವಸ್ತುಗಳಿಂದ ತಯಾರಿಸಲಾದ ಪರಿಸರ ಸ್ನೇಹಿ ಪ್ರಚಾರ ಉತ್ಪನ್ನಗಳನ್ನು ಅನ್ವೇಷಿಸಿ.",
      button: "ಇಕೋ ಅನ್ವೇಷಿಸಿ",
      links: [
        "ಇಕೋ ಶಾಪಿಂಗ್ ಮತ್ತು ಟೋಟ್ ಬ್ಯಾಗ್‌ಗಳು",
        "ಇಕೋ-ಫ್ರೆಂಡ್ಲಿ ಡ್ರಿಂಕ್ ಬಾಟಲಿಗಳು",
        "ಇಕೋ ಪೋಲೋ ಶರ್ಟ್‌ಗಳು",
        "ಇಕೋ ನೋಟ್‌ಬುಕ್‌ಗಳು",
      ],
    },
  ],
};

function Ranges() {
  const { language } = useLanguage();

  const currentRanges = ranges[language] || ranges.en;

  return (
    <section className="ranges-section">

      <div className="ranges-grid">

        {currentRanges.map((range, index) => (

          <article
            className={`range-card ${range.className}`}
            key={index}
          >

            <div className="range-content">

              <h2>{range.title}</h2>

              <p>{range.description}</p>

              <a
                href="#"
                className="range-button"
              >
                {range.button}
                <span>→</span>
              </a>

            </div>

            <div className="range-image-wrap">

              <img
                src={range.image}
                alt=""
                className="range-image"
              />

            </div>

            <div className="range-hover">

              <a
                href="#"
                className="range-hover-button"
              >
                {range.button}
                <span>→</span>
              </a>

              <div className="range-links">

                {range.links.map((link, linkIndex) => (

                  <a
                    href="#"
                    key={linkIndex}
                  >
                    {link}
                  </a>

                ))}

              </div>

            </div>

          </article>

        ))}

      </div>

    </section>
  );
}

export default Ranges;