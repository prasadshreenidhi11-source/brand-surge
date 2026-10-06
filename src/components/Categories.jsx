import { useLanguage } from "./language/LanguageContext";
import "./Categories.css";

const categories = {
  en: [
    {
      image: "/images/category-drinkware.png",
      title: "Drinkware",
      description:
        "Branded coffee cups and stainless bottles that travel from desk to commute.",
      button: "View All Drinkware",
      items: [
        "Metal Drink Bottles",
        "Vacuum Insulated Bottles",
        "Reusable Coffee Cups & Keep Cups",
        "Mugs",
      ],
    },
    {
      image: "/images/category-clothing.png",
      title: "Clothing & Workwear",
      description:
        "Branded clothing that sharpens your team's look while showing off your brand.",
      button: "View All Clothing & Workwear",
      items: [
        "Polo Shirts",
        "T-Shirts",
        "Hoodies",
        "Hi Vis Workwear",
      ],
    },
    {
      image: "/images/category-bags.png",
      title: "Bags",
      description:
        "From branded tote bags at conferences to everyday backpacks, your logo goes wherever they do.",
      button: "View All Bags",
      items: [
        "Tote Bags",
        "Backpacks",
        "Cooler Bags",
        "Laptop Bags",
      ],
    },
    {
      image: "/images/category-office.png",
      title: "Office & Stationery",
      description:
        "Pens, notebooks and desktop staples that stay on hand long after the meeting ends.",
      button: "View All Office & Stationery",
      items: [
        "Pens",
        "Notebooks & Journals",
        "Sticky Notes & Flags",
        "Mouse Pads & Desk Mats",
      ],
    },
    {
      image: "/images/category-tech.png",
      title: "Tech",
      description:
        "Power banks, wireless chargers and USBs – practical, modern tools people actually rely on.",
      button: "View All Tech",
      items: [
        "Power Banks",
        "Wireless Chargers",
        "Earbuds",
        "USB Sticks & Flash Drives",
      ],
    },
    {
      image: "/images/category-headwear.png",
      title: "Headwear",
      description:
        "Branded caps and hats that keep your logo front and centre wherever the day takes them.",
      button: "View All Headwear",
      items: [
        "Caps",
        "Beanies",
        "Bucket Hats",
        "Snapback Caps",
      ],
    },
  ],

  hi: [
    {
      image: "/images/category-drinkware.png",
      title: "ड्रिंकवेयर",
      description:
        "ब्रांडेड कॉफी कप और स्टेनलेस बोतलें, जो डेस्क से लेकर सफर तक आपके साथ रहती हैं।",
      button: "सभी ड्रिंकवेयर देखें",
      items: [
        "मेटल ड्रिंक बोतलें",
        "वैक्यूम इंसुलेटेड बोतलें",
        "रीयूजेबल कॉफी कप और कीप कप",
        "मग",
      ],
    },
    {
      image: "/images/category-clothing.png",
      title: "कपड़े और वर्कवियर",
      description:
        "ब्रांडेड कपड़े जो आपके ब्रांड को दिखाते हुए आपकी टीम के लुक को बेहतर बनाते हैं।",
      button: "सभी कपड़े और वर्कवियर देखें",
      items: [
        "पोलो शर्ट",
        "टी-शर्ट",
        "हुडी",
        "हाई-विज़ वर्कवियर",
      ],
    },
    {
      image: "/images/category-bags.png",
      title: "बैग",
      description:
        "कॉन्फ्रेंस के ब्रांडेड टोट बैग से लेकर रोज़मर्रा के बैकपैक तक, आपका लोगो उनके साथ हर जगह जाता है।",
      button: "सभी बैग देखें",
      items: [
        "टोट बैग",
        "बैकपैक",
        "कूलर बैग",
        "लैपटॉप बैग",
      ],
    },
    {
      image: "/images/category-office.png",
      title: "ऑफिस और स्टेशनरी",
      description:
        "पेन, नोटबुक और डेस्क की जरूरी चीज़ें जो मीटिंग खत्म होने के बाद भी लंबे समय तक उपयोग में रहती हैं।",
      button: "सभी ऑफिस और स्टेशनरी देखें",
      items: [
        "पेन",
        "नोटबुक और जर्नल",
        "स्टिकी नोट्स और फ्लैग्स",
        "माउस पैड और डेस्क मैट",
      ],
    },
    {
      image: "/images/category-tech.png",
      title: "टेक",
      description:
        "पावर बैंक, वायरलेस चार्जर और USB – उपयोगी और आधुनिक टूल्स जिन पर लोग वास्तव में भरोसा करते हैं।",
      button: "सभी टेक देखें",
      items: [
        "पावर बैंक",
        "वायरलेस चार्जर",
        "ईयरबड्स",
        "USB स्टिक्स और फ्लैश ड्राइव",
      ],
    },
    {
      image: "/images/category-headwear.png",
      title: "हेडवियर",
      description:
        "ब्रांडेड कैप और हैट जो दिनभर आपके लोगो को सबसे आगे रखते हैं।",
      button: "सभी हेडवियर देखें",
      items: [
        "कैप",
        "बीनी",
        "बकेट हैट",
        "स्नैपबैक कैप",
      ],
    },
  ],

  kn: [
    {
      image: "/images/category-drinkware.png",
      title: "ಡ್ರಿಂಕ್‌ವೇರ್",
      description:
        "ಡೆಸ್ಕ್‌ನಿಂದ ಪ್ರಯಾಣದವರೆಗೆ ನಿಮ್ಮೊಂದಿಗೆ ಸಾಗುವ ಬ್ರ್ಯಾಂಡೆಡ್ ಕಾಫಿ ಕಪ್‌ಗಳು ಮತ್ತು ಸ್ಟೇನ್‌ಲೆಸ್ ಬಾಟಲಿಗಳು.",
      button: "ಎಲ್ಲಾ ಡ್ರಿಂಕ್‌ವೇರ್ ನೋಡಿ",
      items: [
        "ಮೆಟಲ್ ಡ್ರಿಂಕ್ ಬಾಟಲಿಗಳು",
        "ವ್ಯಾಕ್ಯೂಮ್ ಇನ್ಸುಲೇಟೆಡ್ ಬಾಟಲಿಗಳು",
        "ಮರುಬಳಕೆ ಮಾಡಬಹುದಾದ ಕಾಫಿ ಕಪ್‌ಗಳು ಮತ್ತು ಕೀಪ್ ಕಪ್‌ಗಳು",
        "ಮಗ್‌ಗಳು",
      ],
    },
    {
      image: "/images/category-clothing.png",
      title: "ಬಟ್ಟೆ ಮತ್ತು ವರ್ಕ್‌ವೇರ್",
      description:
        "ನಿಮ್ಮ ಬ್ರ್ಯಾಂಡ್ ಅನ್ನು ಪ್ರದರ್ಶಿಸುತ್ತಾ ನಿಮ್ಮ ತಂಡದ ಲುಕ್ ಅನ್ನು ಉತ್ತಮಗೊಳಿಸುವ ಬ್ರ್ಯಾಂಡೆಡ್ ಬಟ್ಟೆಗಳು.",
      button: "ಎಲ್ಲಾ ಬಟ್ಟೆ ಮತ್ತು ವರ್ಕ್‌ವೇರ್ ನೋಡಿ",
      items: [
        "ಪೋಲೋ ಶರ್ಟ್‌ಗಳು",
        "ಟಿ-ಶರ್ಟ್‌ಗಳು",
        "ಹುಡೀಸ್",
        "ಹೈ-ವಿಸ್ ವರ್ಕ್‌ವೇರ್",
      ],
    },
    {
      image: "/images/category-bags.png",
      title: "ಬ್ಯಾಗ್‌ಗಳು",
      description:
        "ಕಾನ್ಫರೆನ್ಸ್‌ಗಳಲ್ಲಿನ ಬ್ರ್ಯಾಂಡೆಡ್ ಟೋಟ್ ಬ್ಯಾಗ್‌ಗಳಿಂದ ಹಿಡಿದು ದಿನನಿತ್ಯದ ಬ್ಯಾಕ್‌ಪ್ಯಾಕ್‌ಗಳವರೆಗೆ, ನಿಮ್ಮ ಲೋಗೋ ಅವರೊಂದಿಗೆ ಎಲ್ಲೆಡೆ ಹೋಗುತ್ತದೆ.",
      button: "ಎಲ್ಲಾ ಬ್ಯಾಗ್‌ಗಳನ್ನು ನೋಡಿ",
      items: [
        "ಟೋಟ್ ಬ್ಯಾಗ್‌ಗಳು",
        "ಬ್ಯಾಕ್‌ಪ್ಯಾಕ್‌ಗಳು",
        "ಕೂಲರ್ ಬ್ಯಾಗ್‌ಗಳು",
        "ಲ್ಯಾಪ್‌ಟಾಪ್ ಬ್ಯಾಗ್‌ಗಳು",
      ],
    },
    {
      image: "/images/category-office.png",
      title: "ಆಫೀಸ್ ಮತ್ತು ಸ್ಟೇಷನರಿ",
      description:
        "ಮೀಟಿಂಗ್ ಮುಗಿದ ನಂತರವೂ ದೀರ್ಘಕಾಲ ಬಳಸುವ ಪೆನ್‌ಗಳು, ನೋಟ್‌ಬುಕ್‌ಗಳು ಮತ್ತು ಡೆಸ್ಕ್ ಅಗತ್ಯ ವಸ್ತುಗಳು.",
      button: "ಎಲ್ಲಾ ಆಫೀಸ್ ಮತ್ತು ಸ್ಟೇಷನರಿ ನೋಡಿ",
      items: [
        "ಪೆನ್‌ಗಳು",
        "ನೋಟ್‌ಬುಕ್‌ಗಳು ಮತ್ತು ಜರ್ನಲ್‌ಗಳು",
        "ಸ್ಟಿಕ್ಕಿ ನೋಟ್‌ಗಳು ಮತ್ತು ಫ್ಲ್ಯಾಗ್‌ಗಳು",
        "ಮೌಸ್ ಪ್ಯಾಡ್‌ಗಳು ಮತ್ತು ಡೆಸ್ಕ್ ಮ್ಯಾಟ್‌ಗಳು",
      ],
    },
    {
      image: "/images/category-tech.png",
      title: "ಟೆಕ್",
      description:
        "ಪವರ್ ಬ್ಯಾಂಕ್‌ಗಳು, ವೈರ್‌ಲೆಸ್ ಚಾರ್ಜರ್‌ಗಳು ಮತ್ತು USBಗಳು – ಜನರು ನಿಜವಾಗಿಯೂ ಅವಲಂಬಿಸುವ ಉಪಯುಕ್ತ ಮತ್ತು ಆಧುನಿಕ ಸಾಧನಗಳು.",
      button: "ಎಲ್ಲಾ ಟೆಕ್ ನೋಡಿ",
      items: [
        "ಪವರ್ ಬ್ಯಾಂಕ್‌ಗಳು",
        "ವೈರ್‌ಲೆಸ್ ಚಾರ್ಜರ್‌ಗಳು",
        "ಇಯರ್‌ಬಡ್ಸ್",
        "USB ಸ್ಟಿಕ್‌ಗಳು ಮತ್ತು ಫ್ಲ್ಯಾಶ್ ಡ್ರೈವ್‌ಗಳು",
      ],
    },
    {
      image: "/images/category-headwear.png",
      title: "ಹೆಡ್‌ವೇರ್",
      description:
        "ದಿನ ಎಲ್ಲಿಗೆ ಕರೆದೊಯ್ದರೂ ನಿಮ್ಮ ಲೋಗೋವನ್ನು ಮುಂಚೂಣಿಯಲ್ಲಿ ಇರಿಸುವ ಬ್ರ್ಯಾಂಡೆಡ್ ಕ್ಯಾಪ್‌ಗಳು ಮತ್ತು ಟೋಪಿಗಳು.",
      button: "ಎಲ್ಲಾ ಹೆಡ್‌ವೇರ್ ನೋಡಿ",
      items: [
        "ಕ್ಯಾಪ್‌ಗಳು",
        "ಬೀನಿಗಳು",
        "ಬಕೆಟ್ ಹ್ಯಾಟ್‌ಗಳು",
        "ಸ್ನ್ಯಾಪ್‌ಬ್ಯಾಕ್ ಕ್ಯಾಪ್‌ಗಳು",
      ],
    },
  ],
};

const headings = {
  en: "Promotional products worth putting your name on",
  hi: "ऐसे प्रमोशनल प्रोडक्ट्स जिन पर अपना नाम लगाना बनता है",
  kn: "ನಿಮ್ಮ ಹೆಸರನ್ನು ಹಾಕಲು ಯೋಗ್ಯವಾದ ಪ್ರಚಾರ ಉತ್ಪನ್ನಗಳು",
};

const shopAllText = {
  en: "Shop All",
  hi: "सभी खरीदें",
  kn: "ಎಲ್ಲವನ್ನೂ ಖರೀದಿಸಿ",
};

function Categories() {
  const { language } = useLanguage();

  const currentCategories = categories[language] || categories.en;
  const heading = headings[language] || headings.en;
  const shopAll = shopAllText[language] || shopAllText.en;

  return (
    <section className="categories-section">
      <div className="categories-header">

        <h2>{heading}</h2>

        <a href="#" className="categories-shop-all">
          {shopAll}
        </a>

      </div>

      <div className="categories-grid">

        {currentCategories.map((category, index) => (
          <article
            className="category-card"
            key={index}
          >

            <img
              src={category.image}
              alt={category.title}
              className="category-image"
            />

            <div className="category-overlay"></div>

            <div className="category-top">

              <h3>{category.title}</h3>

              <p>{category.description}</p>

            </div>

            <div className="category-bottom">

              <a
                href="#"
                className="category-button"
              >
                {category.button}
                <span>→</span>
              </a>

              <div className="category-links">

                {category.items.map((item, itemIndex) => (
                  <a
                    href="#"
                    key={itemIndex}
                  >
                    {item}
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

export default Categories;