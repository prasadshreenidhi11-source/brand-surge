import { useState } from "react";
import { useLanguage } from "./language/LanguageContext";
import "./FAQ.css";

const questions = {
  en: [
    {
      question: "Can I see a proof before you print?",
      answer:
        "Yes – we provide a free digital mockup with every order. Nothing gets made until you approve it.",
    },
    {
      question: "What's your minimum order quantity?",
      answer:
        "It varies by product, but you'll see the MOQ listed on each page. Need less? Ask us – we might still be able to help.",
    },
    {
      question: "Do you offer samples?",
      answer:
        "Absolutely. If you want to check the feel, size or quality, just let us know when you request a quote.",
    },
    {
      question: "What format should I supply my design in?",
      answer:
        "Vector files (.eps or .ai) are ideal, but send what you have. Our team can sort it.",
    },
  ],

  hi: [
    {
      question: "क्या प्रिंट करने से पहले मुझे प्रूफ दिखाया जा सकता है?",
      answer:
        "हाँ – हम हर ऑर्डर के साथ एक मुफ्त डिजिटल मॉकअप प्रदान करते हैं। आपकी मंज़ूरी मिलने तक कुछ भी तैयार नहीं किया जाता।",
    },
    {
      question: "आपकी न्यूनतम ऑर्डर मात्रा क्या है?",
      answer:
        "यह प्रोडक्ट के अनुसार अलग होती है, लेकिन आपको हर पेज पर MOQ दिया हुआ मिलेगा। कम चाहिए? हमसे पूछें – शायद हम आपकी मदद कर सकें।",
    },
    {
      question: "क्या आप सैंपल देते हैं?",
      answer:
        "बिल्कुल। अगर आप प्रोडक्ट की गुणवत्ता, आकार या अनुभव को पहले देखना चाहते हैं, तो कोटेशन मांगते समय हमें बताएं।",
    },
    {
      question: "मुझे अपना डिज़ाइन किस फॉर्मेट में देना चाहिए?",
      answer:
        "Vector files (.eps या .ai) सबसे बेहतर हैं, लेकिन आपके पास जो भी है वह भेजें। हमारी टीम उसे संभाल सकती है।",
    },
  ],

  kn: [
    {
      question: "ಪ್ರಿಂಟ್ ಮಾಡುವ ಮೊದಲು ನಾನು ಪ್ರೂಫ್ ನೋಡಬಹುದೇ?",
      answer:
        "ಹೌದು – ಪ್ರತಿಯೊಂದು ಆರ್ಡರ್‌ನೊಂದಿಗೆ ನಾವು ಉಚಿತ ಡಿಜಿಟಲ್ ಮಾಕಪ್ ನೀಡುತ್ತೇವೆ. ನೀವು ಅನುಮೋದಿಸುವವರೆಗೆ ಯಾವುದೇ ಉತ್ಪನ್ನವನ್ನು ತಯಾರಿಸಲಾಗುವುದಿಲ್ಲ.",
    },
    {
      question: "ನಿಮ್ಮ ಕನಿಷ್ಠ ಆರ್ಡರ್ ಪ್ರಮಾಣ ಎಷ್ಟು?",
      answer:
        "ಇದು ಉತ್ಪನ್ನದ ಮೇಲೆ ಅವಲಂಬಿತವಾಗಿರುತ್ತದೆ, ಆದರೆ ಪ್ರತಿ ಪುಟದಲ್ಲೂ MOQ ಅನ್ನು ನೋಡಬಹುದು. ಕಡಿಮೆ ಪ್ರಮಾಣ ಬೇಕೇ? ನಮ್ಮನ್ನು ಕೇಳಿ – ನಾವು ಸಹಾಯ ಮಾಡಲು ಸಾಧ್ಯವಾಗಬಹುದು.",
    },
    {
      question: "ನೀವು ಸ್ಯಾಂಪಲ್‌ಗಳನ್ನು ನೀಡುತ್ತೀರಾ?",
      answer:
        "ಖಂಡಿತವಾಗಿಯೂ. ಉತ್ಪನ್ನದ ಗುಣಮಟ್ಟ, ಗಾತ್ರ ಅಥವಾ ಅನುಭವವನ್ನು ಪರಿಶೀಲಿಸಲು ಬಯಸಿದರೆ, ಕೋಟೇಶನ್ ಕೇಳುವಾಗ ನಮಗೆ ತಿಳಿಸಿ.",
    },
    {
      question: "ನನ್ನ ವಿನ್ಯಾಸವನ್ನು ಯಾವ ಫಾರ್ಮ್ಯಾಟ್‌ನಲ್ಲಿ ನೀಡಬೇಕು?",
      answer:
        "Vector files (.eps ಅಥವಾ .ai) ಉತ್ತಮವಾಗಿವೆ, ಆದರೆ ನಿಮ್ಮ ಬಳಿ ಇರುವ ಯಾವುದೇ ಫೈಲ್ ಅನ್ನು ಕಳುಹಿಸಿ. ನಮ್ಮ ತಂಡ ಅದನ್ನು ಸರಿಪಡಿಸಬಹುದು.",
    },
  ],
};

const translations = {
  en: {
    label: "FAQ",
    heading: "Frequently asked questions",
    help: "Need more help? Ask a question",
  },

  hi: {
    label: "अक्सर पूछे जाने वाले सवाल",
    heading: "अक्सर पूछे जाने वाले प्रश्न",
    help: "और मदद चाहिए? एक सवाल पूछें",
  },

  kn: {
    label: "FAQ",
    heading: "ಪದೇ ಪದೇ ಕೇಳಲಾಗುವ ಪ್ರಶ್ನೆಗಳು",
    help: "ಇನ್ನಷ್ಟು ಸಹಾಯ ಬೇಕೇ? ಒಂದು ಪ್ರಶ್ನೆ ಕೇಳಿ",
  },
};

function FAQ() {
  const { language } = useLanguage();

  const [openIndex, setOpenIndex] = useState(null);

  const t = translations[language] || translations.en;
  const currentQuestions = questions[language] || questions.en;

  const toggleQuestion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="faq-section">
      <div className="faq-container">

        <div className="faq-header">

          <span className="faq-label">
            {t.label}
          </span>

          <h2>{t.heading}</h2>

          <p>
            {t.help}
          </p>

        </div>

        <div className="faq-list">

          {currentQuestions.map((item, index) => {

            const isOpen = openIndex === index;

            return (
              <div
                className={`faq-item ${
                  isOpen ? "faq-item-open" : ""
                }`}
                key={index}
              >

                <button
                  className="faq-question"
                  onClick={() => toggleQuestion(index)}
                  aria-expanded={isOpen}
                >

                  <span>{item.question}</span>

                  <span className="faq-icon">
                    {isOpen ? "−" : "+"}
                  </span>

                </button>

                <div className="faq-answer-wrap">

                  <div className="faq-answer">
                    <p>{item.answer}</p>
                  </div>

                </div>

              </div>
            );
          })}

        </div>

      </div>
    </section>
  );
}

export default FAQ;