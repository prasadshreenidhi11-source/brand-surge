import { useLanguage } from "./language/LanguageContext";
import "./Policies.css";

const translations = {
  en: {
    heroTag: "BRAND SURGE",
    heroTitle: "Policies & Information",
    heroText:
      "Everything you need to know about privacy, terms and marketing communication.",

    privacyNav: "Privacy Policy",
    termsNav: "Terms & Conditions",
    marketingNav: "Marketing Rules",

    privacyLabel: "PRIVACY POLICY",
    privacyTitle: "Privacy Policy",

    privacyIntro:
      "At Brand Surge, we respect your privacy and are committed to protecting the personal information you provide to us.",

    informationCollectTitle: "Information We Collect",
    informationCollectText:
      "When you contact us, request a quote, place an order or subscribe to communications, we may collect information such as your name, email address, phone number, business details and delivery information.",

    useInformationTitle: "How We Use Your Information",
    useInformationText:
      "We may use your information to respond to enquiries, process orders, provide quotes, communicate about your requests and improve our products and services.",

    protectionTitle: "Protection of Your Information",
    protectionText:
      "We take reasonable steps to protect the personal information provided to us and to prevent unauthorised access, misuse or disclosure.",

    contactTitle: "Contact",
    contactText:
      "If you have questions about how your information is handled, please contact us at info@brandsurge.com.au.",

    termsLabel: "TERMS & CONDITIONS",
    termsTitle: "Terms & Conditions",

    termsIntro:
      "By using the Brand Surge website or purchasing our products and services, you agree to the applicable terms and conditions.",

    ordersTitle: "Orders",
    ordersText:
      "Orders are subject to product availability, pricing and confirmation by Brand Surge. Product specifications, quantities and artwork requirements should be confirmed before production.",

    artworkTitle: "Artwork & Approval",
    artworkText:
      "Customers are responsible for supplying suitable artwork and approving proofs before production. Production may begin once artwork has been approved.",

    pricingTitle: "Pricing",
    pricingText:
      "Prices may vary depending on the product, quantity, decoration method, artwork and delivery requirements. Any applicable quotation will outline the agreed pricing.",

    deliveryTitle: "Delivery",
    deliveryText:
      "Delivery timeframes can vary depending on product availability, production requirements and delivery location. Estimated timeframes are provided as guidance and may change due to circumstances outside our control.",

    changesTitle: "Changes & Cancellations",
    changesText:
      "Changes or cancellations may be subject to production status, supplier requirements and applicable costs. Please contact us as soon as possible if you need to make a change to an order.",

    marketingLabel: "MARKETING RULES",
    marketingTitle: "Marketing Rules",

    marketingIntro:
      "These guidelines explain how Brand Surge may communicate with customers and website visitors about products, services, promotions and other updates.",

    marketingCommunicationsTitle: "Marketing Communications",
    marketingCommunicationsText:
      "We may send marketing communications when you have requested or consented to receive them, where permitted by applicable law.",

    promotionalTitle: "Promotional Offers",
    promotionalText:
      "Promotional offers may be subject to specific conditions, availability, minimum quantities, time limits or other restrictions. These conditions will be communicated with the relevant offer.",

    emailTitle: "Email Communications",
    emailText:
      "Marketing emails may include information about new products, promotional merchandise, ideas, offers and Brand Surge updates.",

    unsubscribeTitle: "Unsubscribing",
    unsubscribeText:
      "You can unsubscribe from marketing communications at any time by using the unsubscribe option included in our marketing emails or by contacting us directly.",

    thirdPartyTitle: "Third-Party Content",
    thirdPartyText:
      "Where promotional communications include links to third-party websites or services, those websites are subject to their own terms and privacy policies.",

    question: "HAVE A QUESTION?",
    moreInfo: "Need more information?",
    moreInfoText:
      "If you have any questions about these policies, please contact Brand Surge.",
  },

  hi: {
    heroTag: "ब्रांड सर्ज",
    heroTitle: "नीतियां और जानकारी",
    heroText:
      "गोपनीयता, नियमों और मार्केटिंग संचार के बारे में आवश्यक सभी जानकारी।",

    privacyNav: "गोपनीयता नीति",
    termsNav: "नियम और शर्तें",
    marketingNav: "मार्केटिंग नियम",

    privacyLabel: "गोपनीयता नीति",
    privacyTitle: "गोपनीयता नीति",

    privacyIntro:
      "Brand Surge में हम आपकी गोपनीयता का सम्मान करते हैं और आपके द्वारा दी गई व्यक्तिगत जानकारी की सुरक्षा के लिए प्रतिबद्ध हैं।",

    informationCollectTitle: "हम कौन सी जानकारी एकत्र करते हैं",
    informationCollectText:
      "जब आप हमसे संपर्क करते हैं, कोटेशन मांगते हैं, ऑर्डर देते हैं या संचार के लिए सदस्यता लेते हैं, तो हम आपका नाम, ईमेल पता, फोन नंबर, व्यवसाय की जानकारी और डिलीवरी की जानकारी जैसी जानकारी एकत्र कर सकते हैं।",

    useInformationTitle: "हम आपकी जानकारी का उपयोग कैसे करते हैं",
    useInformationText:
      "हम आपकी जानकारी का उपयोग पूछताछ का जवाब देने, ऑर्डर संसाधित करने, कोटेशन देने, आपके अनुरोधों के बारे में संवाद करने और अपने उत्पादों और सेवाओं को बेहतर बनाने के लिए कर सकते हैं।",

    protectionTitle: "आपकी जानकारी की सुरक्षा",
    protectionText:
      "हम आपके द्वारा दी गई व्यक्तिगत जानकारी की सुरक्षा और अनधिकृत पहुंच, दुरुपयोग या खुलासे को रोकने के लिए उचित कदम उठाते हैं।",

    contactTitle: "संपर्क",
    contactText:
      "यदि आपकी जानकारी को संभालने के तरीके के बारे में आपके कोई प्रश्न हैं, तो info@brandsurge.com.au पर संपर्क करें।",

    termsLabel: "नियम और शर्तें",
    termsTitle: "नियम और शर्तें",

    termsIntro:
      "Brand Surge वेबसाइट का उपयोग करके या हमारे उत्पाद और सेवाएं खरीदकर, आप लागू नियमों और शर्तों से सहमत होते हैं।",

    ordersTitle: "ऑर्डर",
    ordersText:
      "ऑर्डर उत्पाद की उपलब्धता, कीमत और Brand Surge की पुष्टि के अधीन हैं। उत्पादन से पहले उत्पाद की जानकारी, मात्रा और आर्टवर्क की आवश्यकताओं की पुष्टि की जानी चाहिए।",

    artworkTitle: "आर्टवर्क और स्वीकृति",
    artworkText:
      "ग्राहक उपयुक्त आर्टवर्क देने और उत्पादन से पहले प्रूफ को मंजूरी देने के लिए जिम्मेदार हैं। आर्टवर्क की मंजूरी मिलने के बाद उत्पादन शुरू हो सकता है।",

    pricingTitle: "कीमत",
    pricingText:
      "कीमत उत्पाद, मात्रा, सजावट की विधि, आर्टवर्क और डिलीवरी की आवश्यकताओं के अनुसार बदल सकती है। लागू कोटेशन में सहमत कीमत दी जाएगी।",

    deliveryTitle: "डिलीवरी",
    deliveryText:
      "डिलीवरी का समय उत्पाद की उपलब्धता, उत्पादन की आवश्यकताओं और डिलीवरी स्थान के अनुसार अलग हो सकता है। अनुमानित समय केवल मार्गदर्शन के लिए दिया जाता है और हमारे नियंत्रण से बाहर की परिस्थितियों के कारण बदल सकता है।",

    changesTitle: "परिवर्तन और रद्दीकरण",
    changesText:
      "परिवर्तन या रद्दीकरण उत्पादन की स्थिति, सप्लायर की आवश्यकताओं और लागू लागतों के अधीन हो सकते हैं। यदि आपको ऑर्डर में बदलाव करना है, तो जल्द से जल्द हमसे संपर्क करें।",

    marketingLabel: "मार्केटिंग नियम",
    marketingTitle: "मार्केटिंग नियम",

    marketingIntro:
      "ये दिशानिर्देश बताते हैं कि Brand Surge उत्पादों, सेवाओं, प्रमोशन और अन्य अपडेट के बारे में ग्राहकों और वेबसाइट विज़िटर्स से कैसे संवाद कर सकता है।",

    marketingCommunicationsTitle: "मार्केटिंग संचार",
    marketingCommunicationsText:
      "जहां लागू कानून इसकी अनुमति देता है, हम आपके अनुरोध या सहमति के बाद मार्केटिंग संचार भेज सकते हैं।",

    promotionalTitle: "प्रमोशनल ऑफर",
    promotionalText:
      "प्रमोशनल ऑफर कुछ विशेष शर्तों, उपलब्धता, न्यूनतम मात्रा, समय सीमा या अन्य प्रतिबंधों के अधीन हो सकते हैं। संबंधित ऑफर के साथ इन शर्तों की जानकारी दी जाएगी।",

    emailTitle: "ईमेल संचार",
    emailText:
      "मार्केटिंग ईमेल में नए उत्पादों, प्रमोशनल मर्चेंडाइज, आइडिया, ऑफर और Brand Surge अपडेट की जानकारी शामिल हो सकती है।",

    unsubscribeTitle: "सदस्यता समाप्त करना",
    unsubscribeText:
      "आप हमारे मार्केटिंग ईमेल में दिए गए अनसब्सक्राइब विकल्प का उपयोग करके या सीधे हमसे संपर्क करके किसी भी समय मार्केटिंग संचार से सदस्यता समाप्त कर सकते हैं।",

    thirdPartyTitle: "थर्ड-पार्टी सामग्री",
    thirdPartyText:
      "यदि प्रमोशनल संचार में थर्ड-पार्टी वेबसाइट या सेवाओं के लिंक शामिल हैं, तो वे वेबसाइट अपनी स्वयं की शर्तों और गोपनीयता नीतियों के अधीन होंगी।",

    question: "कोई सवाल है?",
    moreInfo: "और जानकारी चाहिए?",
    moreInfoText:
      "यदि इन नीतियों के बारे में आपके कोई प्रश्न हैं, तो Brand Surge से संपर्क करें।",
  },

  kn: {
    heroTag: "ಬ್ರ್ಯಾಂಡ್ ಸರ್ಜ್",
    heroTitle: "ನೀತಿಗಳು ಮತ್ತು ಮಾಹಿತಿ",
    heroText:
      "ಗೌಪ್ಯತೆ, ನಿಯಮಗಳು ಮತ್ತು ಮಾರ್ಕೆಟಿಂಗ್ ಸಂವಹನದ ಬಗ್ಗೆ ನೀವು ತಿಳಿದುಕೊಳ್ಳಬೇಕಾದ ಎಲ್ಲಾ ಮಾಹಿತಿ.",

    privacyNav: "ಗೌಪ್ಯತಾ ನೀತಿ",
    termsNav: "ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು",
    marketingNav: "ಮಾರ್ಕೆಟಿಂಗ್ ನಿಯಮಗಳು",

    privacyLabel: "ಗೌಪ್ಯತಾ ನೀತಿ",
    privacyTitle: "ಗೌಪ್ಯತಾ ನೀತಿ",

    privacyIntro:
      "Brand Surge ನಲ್ಲಿ ನಾವು ನಿಮ್ಮ ಗೌಪ್ಯತೆಯನ್ನು ಗೌರವಿಸುತ್ತೇವೆ ಮತ್ತು ನೀವು ನಮಗೆ ನೀಡುವ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ರಕ್ಷಿಸಲು ಬದ್ಧರಾಗಿದ್ದೇವೆ.",

    informationCollectTitle: "ನಾವು ಸಂಗ್ರಹಿಸುವ ಮಾಹಿತಿ",
    informationCollectText:
      "ನೀವು ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿದಾಗ, ಕೋಟ್ ಕೇಳಿದಾಗ, ಆರ್ಡರ್ ಮಾಡಿದಾಗ ಅಥವಾ ಸಂವಹನಗಳಿಗೆ ಸಬ್‌ಸ್ಕ್ರೈಬ್ ಮಾಡಿದಾಗ, ನಿಮ್ಮ ಹೆಸರು, ಇಮೇಲ್ ವಿಳಾಸ, ಫೋನ್ ಸಂಖ್ಯೆ, ವ್ಯವಹಾರ ವಿವರಗಳು ಮತ್ತು ವಿತರಣಾ ಮಾಹಿತಿಯಂತಹ ಮಾಹಿತಿಯನ್ನು ನಾವು ಸಂಗ್ರಹಿಸಬಹುದು.",

    useInformationTitle: "ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ನಾವು ಹೇಗೆ ಬಳಸುತ್ತೇವೆ",
    useInformationText:
      "ನಿಮ್ಮ ವಿಚಾರಣೆಗಳಿಗೆ ಉತ್ತರಿಸಲು, ಆರ್ಡರ್‌ಗಳನ್ನು ಪ್ರಕ್ರಿಯೆಗೊಳಿಸಲು, ಕೋಟ್‌ಗಳನ್ನು ನೀಡಲು, ನಿಮ್ಮ ವಿನಂತಿಗಳ ಕುರಿತು ಸಂವಹನ ನಡೆಸಲು ಮತ್ತು ನಮ್ಮ ಉತ್ಪನ್ನಗಳು ಹಾಗೂ ಸೇವೆಗಳನ್ನು ಸುಧಾರಿಸಲು ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ನಾವು ಬಳಸಬಹುದು.",

    protectionTitle: "ನಿಮ್ಮ ಮಾಹಿತಿಯ ರಕ್ಷಣೆ",
    protectionText:
      "ನಮಗೆ ನೀಡಲಾದ ವೈಯಕ್ತಿಕ ಮಾಹಿತಿಯನ್ನು ರಕ್ಷಿಸಲು ಮತ್ತು ಅನಧಿಕೃತ ಪ್ರವೇಶ, ದುರುಪಯೋಗ ಅಥವಾ ಬಹಿರಂಗಪಡಿಸುವಿಕೆಯನ್ನು ತಡೆಯಲು ನಾವು ಸೂಕ್ತ ಕ್ರಮಗಳನ್ನು ತೆಗೆದುಕೊಳ್ಳುತ್ತೇವೆ.",

    contactTitle: "ಸಂಪರ್ಕ",
    contactText:
      "ನಿಮ್ಮ ಮಾಹಿತಿಯನ್ನು ಹೇಗೆ ನಿರ್ವಹಿಸಲಾಗುತ್ತದೆ ಎಂಬುದರ ಕುರಿತು ಪ್ರಶ್ನೆಗಳಿದ್ದರೆ info@brandsurge.com.au ಗೆ ಸಂಪರ್ಕಿಸಿ.",

    termsLabel: "ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು",
    termsTitle: "ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳು",

    termsIntro:
      "Brand Surge ವೆಬ್‌ಸೈಟ್ ಬಳಸುವ ಮೂಲಕ ಅಥವಾ ನಮ್ಮ ಉತ್ಪನ್ನಗಳು ಮತ್ತು ಸೇವೆಗಳನ್ನು ಖರೀದಿಸುವ ಮೂಲಕ, ನೀವು ಅನ್ವಯಿಸುವ ನಿಯಮಗಳು ಮತ್ತು ಷರತ್ತುಗಳಿಗೆ ಒಪ್ಪುತ್ತೀರಿ.",

    ordersTitle: "ಆರ್ಡರ್‌ಗಳು",
    ordersText:
      "ಆರ್ಡರ್‌ಗಳು ಉತ್ಪನ್ನದ ಲಭ್ಯತೆ, ಬೆಲೆ ಮತ್ತು Brand Surge ದೃಢೀಕರಣಕ್ಕೆ ಒಳಪಟ್ಟಿರುತ್ತವೆ. ಉತ್ಪಾದನೆಯ ಮೊದಲು ಉತ್ಪನ್ನದ ವಿವರಗಳು, ಪ್ರಮಾಣ ಮತ್ತು ಆರ್ಟ್‌ವರ್ಕ್ ಅಗತ್ಯಗಳನ್ನು ದೃಢೀಕರಿಸಬೇಕು.",

    artworkTitle: "ಆರ್ಟ್‌ವರ್ಕ್ ಮತ್ತು ಅನುಮೋದನೆ",
    artworkText:
      "ಸೂಕ್ತ ಆರ್ಟ್‌ವರ್ಕ್ ಒದಗಿಸುವುದು ಮತ್ತು ಉತ್ಪಾದನೆಯ ಮೊದಲು ಪ್ರೂಫ್‌ಗಳನ್ನು ಅನುಮೋದಿಸುವುದು ಗ್ರಾಹಕರ ಜವಾಬ್ದಾರಿಯಾಗಿದೆ. ಆರ್ಟ್‌ವರ್ಕ್ ಅನುಮೋದನೆಯಾದ ನಂತರ ಉತ್ಪಾದನೆ ಪ್ರಾರಂಭವಾಗಬಹುದು.",

    pricingTitle: "ಬೆಲೆ",
    pricingText:
      "ಉತ್ಪನ್ನ, ಪ್ರಮಾಣ, ಅಲಂಕಾರ ವಿಧಾನ, ಆರ್ಟ್‌ವರ್ಕ್ ಮತ್ತು ವಿತರಣಾ ಅಗತ್ಯಗಳಿಗೆ ಅನುಗುಣವಾಗಿ ಬೆಲೆಗಳು ಬದಲಾಗಬಹುದು. ಅನ್ವಯಿಸುವ ಕೋಟ್‌ನಲ್ಲಿ ಒಪ್ಪಿಕೊಂಡ ಬೆಲೆಯನ್ನು ವಿವರಿಸಲಾಗುತ್ತದೆ.",

    deliveryTitle: "ವಿತರಣೆ",
    deliveryText:
      "ಉತ್ಪನ್ನದ ಲಭ್ಯತೆ, ಉತ್ಪಾದನಾ ಅಗತ್ಯಗಳು ಮತ್ತು ವಿತರಣಾ ಸ್ಥಳದ ಆಧಾರದ ಮೇಲೆ ವಿತರಣಾ ಸಮಯ ಬದಲಾಗಬಹುದು. ಅಂದಾಜು ಸಮಯವನ್ನು ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ನೀಡಲಾಗುತ್ತದೆ ಮತ್ತು ನಮ್ಮ ನಿಯಂತ್ರಣದ ಹೊರಗಿನ ಪರಿಸ್ಥಿತಿಗಳಿಂದ ಬದಲಾಗಬಹುದು.",

    changesTitle: "ಬದಲಾವಣೆಗಳು ಮತ್ತು ರದ್ದತಿಗಳು",
    changesText:
      "ಬದಲಾವಣೆಗಳು ಅಥವಾ ರದ್ದತಿಗಳು ಉತ್ಪಾದನಾ ಸ್ಥಿತಿ, ಪೂರೈಕೆದಾರರ ಅಗತ್ಯಗಳು ಮತ್ತು ಅನ್ವಯಿಸುವ ವೆಚ್ಚಗಳಿಗೆ ಒಳಪಟ್ಟಿರಬಹುದು. ಆರ್ಡರ್‌ನಲ್ಲಿ ಬದಲಾವಣೆ ಮಾಡಬೇಕಾದರೆ ಸಾಧ್ಯವಾದಷ್ಟು ಬೇಗ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ.",

    marketingLabel: "ಮಾರ್ಕೆಟಿಂಗ್ ನಿಯಮಗಳು",
    marketingTitle: "ಮಾರ್ಕೆಟಿಂಗ್ ನಿಯಮಗಳು",

    marketingIntro:
      "ಈ ಮಾರ್ಗಸೂಚಿಗಳು ಉತ್ಪನ್ನಗಳು, ಸೇವೆಗಳು, ಪ್ರಚಾರಗಳು ಮತ್ತು ಇತರ ನವೀಕರಣಗಳ ಕುರಿತು Brand Surge ಗ್ರಾಹಕರು ಮತ್ತು ವೆಬ್‌ಸೈಟ್ ಸಂದರ್ಶಕರೊಂದಿಗೆ ಹೇಗೆ ಸಂವಹನ ನಡೆಸಬಹುದು ಎಂಬುದನ್ನು ವಿವರಿಸುತ್ತವೆ.",

    marketingCommunicationsTitle: "ಮಾರ್ಕೆಟಿಂಗ್ ಸಂವಹನ",
    marketingCommunicationsText:
      "ಅನ್ವಯಿಸುವ ಕಾನೂನು ಅನುಮತಿಸಿದಲ್ಲಿ, ನೀವು ವಿನಂತಿಸಿದಾಗ ಅಥವಾ ಸ್ವೀಕರಿಸಲು ಒಪ್ಪಿಗೆ ನೀಡಿದಾಗ ನಾವು ಮಾರ್ಕೆಟಿಂಗ್ ಸಂವಹನಗಳನ್ನು ಕಳುಹಿಸಬಹುದು.",

    promotionalTitle: "ಪ್ರಚಾರದ ಆಫರ್‌ಗಳು",
    promotionalText:
      "ಪ್ರಚಾರದ ಆಫರ್‌ಗಳು ನಿರ್ದಿಷ್ಟ ಷರತ್ತುಗಳು, ಲಭ್ಯತೆ, ಕನಿಷ್ಠ ಪ್ರಮಾಣ, ಸಮಯ ಮಿತಿ ಅಥವಾ ಇತರ ನಿರ್ಬಂಧಗಳಿಗೆ ಒಳಪಟ್ಟಿರಬಹುದು. ಸಂಬಂಧಿತ ಆಫರ್‌ನೊಂದಿಗೆ ಈ ಷರತ್ತುಗಳನ್ನು ತಿಳಿಸಲಾಗುತ್ತದೆ.",

    emailTitle: "ಇಮೇಲ್ ಸಂವಹನ",
    emailText:
      "ಮಾರ್ಕೆಟಿಂಗ್ ಇಮೇಲ್‌ಗಳಲ್ಲಿ ಹೊಸ ಉತ್ಪನ್ನಗಳು, ಪ್ರಚಾರದ ಮರ್ಚೆಂಡೈಸ್, ಐಡಿಯಾಗಳು, ಆಫರ್‌ಗಳು ಮತ್ತು Brand Surge ನವೀಕರಣಗಳ ಮಾಹಿತಿ ಇರಬಹುದು.",

    unsubscribeTitle: "ಅನ್‌ಸಬ್‌ಸ್ಕ್ರೈಬ್ ಮಾಡುವುದು",
    unsubscribeText:
      "ನಮ್ಮ ಮಾರ್ಕೆಟಿಂಗ್ ಇಮೇಲ್‌ಗಳಲ್ಲಿ ನೀಡಿರುವ ಅನ್‌ಸಬ್‌ಸ್ಕ್ರೈಬ್ ಆಯ್ಕೆಯನ್ನು ಬಳಸುವ ಮೂಲಕ ಅಥವಾ ನೇರವಾಗಿ ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸುವ ಮೂಲಕ ನೀವು ಯಾವುದೇ ಸಮಯದಲ್ಲಿ ಮಾರ್ಕೆಟಿಂಗ್ ಸಂವಹನಗಳಿಂದ ಅನ್‌ಸಬ್‌ಸ್ಕ್ರೈಬ್ ಮಾಡಬಹುದು.",

    thirdPartyTitle: "ಥರ್ಡ್-ಪಾರ್ಟಿ ವಿಷಯ",
    thirdPartyText:
      "ಪ್ರಚಾರದ ಸಂವಹನಗಳಲ್ಲಿ ಥರ್ಡ್-ಪಾರ್ಟಿ ವೆಬ್‌ಸೈಟ್‌ಗಳು ಅಥವಾ ಸೇವೆಗಳ ಲಿಂಕ್‌ಗಳಿದ್ದರೆ, ಆ ವೆಬ್‌ಸೈಟ್‌ಗಳು ತಮ್ಮದೇ ಆದ ನಿಯಮಗಳು ಮತ್ತು ಗೌಪ್ಯತಾ ನೀತಿಗಳಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತವೆ.",

    question: "ಯಾವುದೇ ಪ್ರಶ್ನೆ ಇದೆಯೇ?",
    moreInfo: "ಹೆಚ್ಚಿನ ಮಾಹಿತಿ ಬೇಕೇ?",
    moreInfoText:
      "ಈ ನೀತಿಗಳ ಕುರಿತು ಯಾವುದೇ ಪ್ರಶ್ನೆಗಳಿದ್ದರೆ Brand Surge ಅನ್ನು ಸಂಪರ್ಕಿಸಿ.",
  },
};

function Policies() {
  const { language } = useLanguage();

  const t = translations[language] || translations.en;

  return (
    <main className="policies-page">

      {/* PAGE HEADER */}
      <section className="policies-hero">
        <div className="policies-hero-content">
          <span>{t.heroTag}</span>

          <h1>{t.heroTitle}</h1>

          <p>{t.heroText}</p>
        </div>
      </section>

      {/* POLICY NAVIGATION */}
      <div className="policies-nav">
        <a href="#privacy-policy">
          {t.privacyNav}
        </a>

        <a href="#terms-conditions">
          {t.termsNav}
        </a>

        <a href="#marketing-rules">
          {t.marketingNav}
        </a>
      </div>

      {/* PRIVACY POLICY */}
      <section
        className="policy-section"
        id="privacy-policy"
      >
        <div className="policy-number">01</div>

        <div className="policy-content">
          <span className="policy-label">
            {t.privacyLabel}
          </span>

          <h2>{t.privacyTitle}</h2>

          <p>{t.privacyIntro}</p>

          <h3>{t.informationCollectTitle}</h3>

          <p>{t.informationCollectText}</p>

          <h3>{t.useInformationTitle}</h3>

          <p>{t.useInformationText}</p>

          <h3>{t.protectionTitle}</h3>

          <p>{t.protectionText}</p>

          <h3>{t.contactTitle}</h3>

          <p>{t.contactText}</p>
        </div>
      </section>

      {/* TERMS & CONDITIONS */}
      <section
        className="policy-section policy-section-alt"
        id="terms-conditions"
      >
        <div className="policy-number">02</div>

        <div className="policy-content">
          <span className="policy-label">
            {t.termsLabel}
          </span>

          <h2>{t.termsTitle}</h2>

          <p>{t.termsIntro}</p>

          <h3>{t.ordersTitle}</h3>

          <p>{t.ordersText}</p>

          <h3>{t.artworkTitle}</h3>

          <p>{t.artworkText}</p>

          <h3>{t.pricingTitle}</h3>

          <p>{t.pricingText}</p>

          <h3>{t.deliveryTitle}</h3>

          <p>{t.deliveryText}</p>

          <h3>{t.changesTitle}</h3>

          <p>{t.changesText}</p>
        </div>
      </section>

      {/* MARKETING RULES */}
      <section
        className="policy-section"
        id="marketing-rules"
      >
        <div className="policy-number">03</div>

        <div className="policy-content">
          <span className="policy-label">
            {t.marketingLabel}
          </span>

          <h2>{t.marketingTitle}</h2>

          <p>{t.marketingIntro}</p>

          <h3>{t.marketingCommunicationsTitle}</h3>

          <p>{t.marketingCommunicationsText}</p>

          <h3>{t.promotionalTitle}</h3>

          <p>{t.promotionalText}</p>

          <h3>{t.emailTitle}</h3>

          <p>{t.emailText}</p>

          <h3>{t.unsubscribeTitle}</h3>

          <p>{t.unsubscribeText}</p>

          <h3>{t.thirdPartyTitle}</h3>

          <p>{t.thirdPartyText}</p>
        </div>
      </section>

      {/* CONTACT */}
      <section className="policies-contact">
        <span>{t.question}</span>

        <h2>{t.moreInfo}</h2>

        <p>{t.moreInfoText}</p>

        <a href="mailto:info@brandsurge.com.au">
          info@brandsurge.com.au
          <span>→</span>
        </a>
      </section>

    </main>
  );
}

export default Policies;