import {
  ReceiptText,
  Timer,
  BadgeDollarSign,
  FileCheck2,
} from "lucide-react";

import { useLanguage } from "./language/LanguageContext";
import "./Benefits.css";

const benefits = {
  en: [
    {
      title: "No setup fees",
      text: "What you see is what you pay.",
      icon: ReceiptText,
    },
    {
      title: "Express turnaround",
      text: "24-hour & 3-day production options.",
      icon: Timer,
    },
    {
      title: "Price guarantee",
      text: "Find the same item cheaper? We'll match it.",
      icon: BadgeDollarSign,
    },
    {
      title: "Free mockups",
      text: "Design-checked before we print.",
      icon: FileCheck2,
    },
  ],

  hi: [
    {
      title: "कोई सेटअप शुल्क नहीं",
      text: "जो आप देखते हैं, वही कीमत आप देते हैं।",
      icon: ReceiptText,
    },
    {
      title: "एक्सप्रेस टर्नअराउंड",
      text: "24 घंटे और 3 दिन के प्रोडक्शन विकल्प।",
      icon: Timer,
    },
    {
      title: "कीमत की गारंटी",
      text: "वही आइटम कहीं सस्ता मिला? हम कीमत मैच करेंगे।",
      icon: BadgeDollarSign,
    },
    {
      title: "मुफ्त मॉकअप",
      text: "प्रिंट करने से पहले डिज़ाइन की जांच की जाती है।",
      icon: FileCheck2,
    },
  ],

  kn: [
    {
      title: "ಯಾವುದೇ ಸೆಟಪ್ ಶುಲ್ಕವಿಲ್ಲ",
      text: "ನೀವು ನೋಡುವ ಬೆಲೆಯನ್ನೇ ನೀವು ಪಾವತಿಸುತ್ತೀರಿ.",
      icon: ReceiptText,
    },
    {
      title: "ಎಕ್ಸ್‌ಪ್ರೆಸ್ ಟರ್ನ್‌ಅರೌಂಡ್",
      text: "24 ಗಂಟೆ ಮತ್ತು 3 ದಿನಗಳ ಉತ್ಪಾದನಾ ಆಯ್ಕೆಗಳು.",
      icon: Timer,
    },
    {
      title: "ಬೆಲೆ ಖಾತರಿ",
      text: "ಅದೇ ಉತ್ಪನ್ನ ಕಡಿಮೆ ಬೆಲೆಗೆ ಸಿಕ್ಕಿದೆಯೇ? ನಾವು ಆ ಬೆಲೆಯನ್ನು ಹೊಂದಿಸುತ್ತೇವೆ.",
      icon: BadgeDollarSign,
    },
    {
      title: "ಉಚಿತ ಮಾಕಪ್‌ಗಳು",
      text: "ಪ್ರಿಂಟ್ ಮಾಡುವ ಮೊದಲು ವಿನ್ಯಾಸವನ್ನು ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.",
      icon: FileCheck2,
    },
  ],
};

function Benefits() {
  const { language } = useLanguage();

  const currentBenefits = benefits[language] || benefits.en;

  return (
    <section className="benefits-section">

      <div className="benefits-container">

        {currentBenefits.map((benefit, index) => {
          const Icon = benefit.icon;

          return (
            <div className="benefit-item" key={index}>

              <div className="benefit-icon">
                <Icon />
              </div>

              <div className="benefit-content">
                <h3>{benefit.title}</h3>
                <p>{benefit.text}</p>
              </div>

            </div>
          );
        })}

      </div>

    </section>
  );
}

export default Benefits;