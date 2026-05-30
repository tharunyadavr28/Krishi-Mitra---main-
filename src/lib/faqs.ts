import type { LangCode } from "@/lib/language";

export type FaqCategory = "weather" | "crop" | "schemes" | "loan" | "call";

export interface FaqContent {
  question: string;
  answer: string;
}

export interface Faq {
  id: number;
  category: FaqCategory;
  /** Optional in-app destination (TanStack Router path) */
  link?: "/weather" | "/schemes" | "/ask" | "/call";
  content: Record<LangCode, FaqContent>;
}

export const FAQS: Faq[] = [
  {
    id: 1,
    category: "weather",
    link: "/weather",
    content: {
      en: { question: "Will it rain today?", answer: "Open the Weather page to see today's rain chance and a farming tip for your area." },
      hi: { question: "क्या आज बारिश होगी?", answer: "मौसम पेज खोलें — वहाँ आज की बारिश की जानकारी और सलाह मिलेगी।" },
      kn: { question: "ಇಂದು ಮಳೆ ಬೀಳುತ್ತದೆಯಾ?", answer: "ಹವಾಮಾನ ಪುಟ ತೆರೆಯಿರಿ — ಇಂದಿನ ಮಳೆ ಮತ್ತು ಸಲಹೆ ಅಲ್ಲಿ ಸಿಗುತ್ತದೆ." },
      ta: { question: "இன்று மழை பெய்யுமா?", answer: "வானிலை பக்கத்தைத் திறக்கவும் — இன்றைய மழை மற்றும் ஆலோசனை அங்கே இருக்கும்." },
      te: { question: "ఈ రోజు వర్షం పడుతుందా?", answer: "వాతావరణ పేజీ తెరవండి — ఈ రోజు వర్షం వివరాలు, సలహా అక్కడ ఉంటాయి." },
    },
  },
  {
    id: 2,
    category: "weather",
    link: "/weather",
    content: {
      en: { question: "What is today's temperature?", answer: "Tap the Weather card to see the current temperature for your location." },
      hi: { question: "आज का तापमान क्या है?", answer: "मौसम कार्ड दबाएं — आपके क्षेत्र का तापमान दिखेगा।" },
      kn: { question: "ಇಂದಿನ ತಾಪಮಾನ ಎಷ್ಟು?", answer: "ಹವಾಮಾನ ಕಾರ್ಡ್ ಒತ್ತಿರಿ — ನಿಮ್ಮ ಪ್ರದೇಶದ ತಾಪಮಾನ ಕಾಣಿಸುತ್ತದೆ." },
      ta: { question: "இன்றைய வெப்பநிலை என்ன?", answer: "வானிலை அட்டையை அழுத்தவும் — உங்கள் பகுதியின் வெப்பநிலை தெரியும்." },
      te: { question: "ఈ రోజు ఉష్ణోగ్రత ఎంత?", answer: "వాతావరణ కార్డ్ నొక్కండి — మీ ప్రాంతం ఉష్ణోగ్రత చూడండి." },
    },
  },
  {
    id: 3,
    category: "weather",
    link: "/weather",
    content: {
      en: { question: "Is it a good time to water crops?", answer: "If rain is expected today, skip irrigation. On hot, dry days water early morning or evening." },
      hi: { question: "क्या अभी फसल को पानी देना सही है?", answer: "अगर बारिश की संभावना है तो सिंचाई न करें। गर्म दिन में सुबह या शाम पानी दें।" },
      kn: { question: "ಈಗ ಬೆಳೆಗಳಿಗೆ ನೀರು ಹಾಕಲು ಸರಿಯಾದ ಸಮಯವೇ?", answer: "ಮಳೆ ಬರುವ ಸಾಧ್ಯತೆ ಇದ್ದರೆ ನೀರಾವರಿ ಬೇಡ. ಬಿಸಿ ದಿನ ಬೆಳಿಗ್ಗೆ ಅಥವಾ ಸಂಜೆ ನೀರು ಹಾಕಿ." },
      ta: { question: "இப்போது பயிர்களுக்கு நீர் விட நல்ல நேரமா?", answer: "மழை வரும் என்றால் நீர்ப்பாசனம் வேண்டாம். வெயில் நாளில் காலை அல்லது மாலை நீர் விடுங்கள்." },
      te: { question: "ఇప్పుడు పంటలకు నీరు ఇవ్వడం సరైన సమయమా?", answer: "వర్షం వస్తుందంటే నీటిపారుదల వద్దు. వేడి రోజు ఉదయం లేదా సాయంత్రం నీరు ఇవ్వండి." },
    },
  },
  {
    id: 4,
    category: "crop",
    link: "/ask",
    content: {
      en: { question: "Which crop is best to grow now?", answer: "Best crop depends on season and soil. Ask by voice — KrishiMitra will suggest one." },
      hi: { question: "अभी कौन सी फसल उगाना बेहतर है?", answer: "मौसम और मिट्टी पर निर्भर करता है। माइक से पूछें — सुझाव मिलेगा।" },
      kn: { question: "ಈಗ ಯಾವ ಬೆಳೆ ಬೆಳೆಸುವುದು ಉತ್ತಮ?", answer: "ಋತು ಮತ್ತು ಮಣ್ಣಿನ ಮೇಲೆ ಅವಲಂಬಿತ. ಮೈಕ್ ಮೂಲಕ ಕೇಳಿ — ಸಲಹೆ ಸಿಗುತ್ತದೆ." },
      ta: { question: "இப்போது எந்த பயிர் பயிரிட நல்லது?", answer: "பருவம் மற்றும் மண்ணைப் பொறுத்தது. மைக் மூலம் கேளுங்கள் — பரிந்துரை கிடைக்கும்." },
      te: { question: "ఇప్పుడు ఏ పంట పండించడం మంచిది?", answer: "సీజన్, నేలను బట్టి ఉంటుంది. మైక్ ద్వారా అడగండి — సూచన వస్తుంది." },
    },
  },
  {
    id: 5,
    category: "crop",
    link: "/ask",
    content: {
      en: { question: "How to remove pests from crops?", answer: "Use neem spray for small attacks. For heavy pests, call Kisan helpline 1800-180-1551." },
      hi: { question: "फसलों से कीट कैसे हटाएं?", answer: "हल्के कीटों के लिए नीम स्प्रे करें। ज़्यादा हो तो किसान हेल्पलाइन 1800-180-1551 पर कॉल करें।" },
      kn: { question: "ಬೆಳೆಗಳಲ್ಲಿ ಕೀಟಗಳನ್ನು ಹೇಗೆ ತೆಗೆದುಹಾಕುವುದು?", answer: "ಸಣ್ಣ ಕೀಟಗಳಿಗೆ ಬೇವಿನ ಸ್ಪ್ರೇ ಬಳಸಿ. ಹೆಚ್ಚಿದ್ದರೆ 1800-180-1551 ಗೆ ಕರೆ ಮಾಡಿ." },
      ta: { question: "பயிர்களில் உள்ள பூச்சிகளை எப்படி அகற்றுவது?", answer: "சிறிய பூச்சிக்கு வேப்ப ஸ்ப்ரே. அதிகம் இருந்தால் 1800-180-1551 அழைக்கவும்." },
      te: { question: "పంటలలో పురుగులను ఎలా తొలగించాలి?", answer: "చిన్న పురుగులకు వేప స్ప్రే చేయండి. ఎక్కువ ఉంటే 1800-180-1551 కు కాల్ చేయండి." },
    },
  },
  {
    id: 6,
    category: "schemes",
    link: "/schemes",
    content: {
      en: { question: "What government schemes are available?", answer: "Open the Schemes page for PM-KISAN, PMFBY, KCC, PMKSY and more — explained simply." },
      hi: { question: "कौन सी सरकारी योजनाएं उपलब्ध हैं?", answer: "योजनाएं पेज खोलें — पीएम-किसान, पीएमएफबीवाई, केसीसी आदि सरल भाषा में।" },
      kn: { question: "ಯಾವ ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು ಲಭ್ಯವಿವೆ?", answer: "ಯೋಜನೆಗಳ ಪುಟ ತೆರೆಯಿರಿ — ಪಿಎಂ-ಕಿಸಾನ್, ಪಿಎಂಎಫ್‌ಬಿವೈ, ಕೆಸಿಸಿ ಸರಳವಾಗಿ." },
      ta: { question: "என்ன அரசு திட்டங்கள் கிடைக்கின்றன?", answer: "திட்டங்கள் பக்கத்தைத் திறக்கவும் — PM-KISAN, PMFBY, KCC எளிய விளக்கம்." },
      te: { question: "ఏ ప్రభుత్వ పథకాలు అందుబాటులో ఉన్నాయి?", answer: "పథకాల పేజీ తెరవండి — PM-KISAN, PMFBY, KCC సరళంగా వివరించబడ్డాయి." },
    },
  },
  {
    id: 7,
    category: "schemes",
    link: "/schemes",
    content: {
      en: { question: "How to apply for PM-Kisan scheme?", answer: "Visit pmkisan.gov.in or your nearest CSC. Carry Aadhaar, bank passbook and land papers." },
      hi: { question: "PM-Kisan योजना के लिए कैसे आवेदन करें?", answer: "pmkisan.gov.in या नज़दीकी CSC जाएं। आधार, बैंक पासबुक और ज़मीन के कागज़ ले जाएं।" },
      kn: { question: "PM-Kisan ಯೋಜನೆಗೆ ಹೇಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬೇಕು?", answer: "pmkisan.gov.in ಅಥವಾ ಹತ್ತಿರದ CSC ಗೆ ಹೋಗಿ. ಆಧಾರ್, ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್, ಭೂಮಿ ದಾಖಲೆ ತೆಗೆದುಕೊಳ್ಳಿ." },
      ta: { question: "PM-Kisan திட்டத்திற்கு எப்படி விண்ணப்பிப்பது?", answer: "pmkisan.gov.in அல்லது அருகிலுள்ள CSC செல்லுங்கள். ஆதார், வங்கி பாஸ்புக், நில ஆவணம் கொண்டு செல்லுங்கள்." },
      te: { question: "PM-Kisan పథకానికి ఎలా దరఖాస్తు చేయాలి?", answer: "pmkisan.gov.in లేదా దగ్గర CSC కి వెళ్లండి. ఆధార్, బ్యాంక్ పాస్‌బుక్, భూమి పత్రాలు తీసుకెళ్లండి." },
    },
  },
  {
    id: 8,
    category: "schemes",
    link: "/schemes",
    content: {
      en: { question: "How to get subsidy for farming?", answer: "Subsidies cover seeds, equipment, solar pumps and more. See the Schemes page for details." },
      hi: { question: "खेती के लिए सब्सिडी कैसे प्राप्त करें?", answer: "बीज, उपकरण, सोलर पंप आदि पर सब्सिडी मिलती है। योजनाएं पेज देखें।" },
      kn: { question: "ಕೃಷಿಗೆ ಸಬ್ಸಿಡಿ ಹೇಗೆ ಪಡೆಯುವುದು?", answer: "ಬೀಜ, ಉಪಕರಣ, ಸೋಲಾರ್ ಪಂಪ್‌ಗೆ ಸಬ್ಸಿಡಿ ಸಿಗುತ್ತದೆ. ಯೋಜನೆಗಳ ಪುಟ ನೋಡಿ." },
      ta: { question: "விவசாயத்திற்கு மானியம் எப்படி பெறுவது?", answer: "விதை, கருவி, சூரிய பம்ப்க்கு மானியம் உண்டு. திட்டங்கள் பக்கம் பார்க்கவும்." },
      te: { question: "వ్యవసాయానికి సబ్సిడీ ఎలా పొందాలి?", answer: "విత్తనాలు, పరికరాలు, సోలార్ పంపులకు సబ్సిడీ ఉంది. పథకాల పేజీ చూడండి." },
    },
  },
  {
    id: 9,
    category: "loan",
    link: "/schemes",
    content: {
      en: { question: "How to apply for Kisan Credit Card?", answer: "Visit any nationalised bank with Aadhaar, land papers and a passport photo to apply for KCC." },
      hi: { question: "किसान क्रेडिट कार्ड के लिए कैसे आवेदन करें?", answer: "किसी भी राष्ट्रीय बैंक में आधार, ज़मीन के कागज़ और फोटो लेकर KCC के लिए आवेदन करें।" },
      kn: { question: "Kisan Credit Card ಗೆ ಹೇಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಬೇಕು?", answer: "ಯಾವುದೇ ರಾಷ್ಟ್ರೀಯ ಬ್ಯಾಂಕ್‌ಗೆ ಆಧಾರ್, ಭೂಮಿ ದಾಖಲೆ, ಫೋಟೋ ತೆಗೆದುಕೊಂಡು KCC ಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ." },
      ta: { question: "Kisan Credit Cardக்கு எப்படி விண்ணப்பிப்பது?", answer: "ஏதேனும் தேசிய வங்கியில் ஆதார், நில ஆவணம், புகைப்படத்துடன் KCC விண்ணப்பிக்கவும்." },
      te: { question: "కిసాన్ క్రెడిట్ కార్డు కోసం ఎలా దరఖాస్తు చేయాలి?", answer: "ఏదైనా జాతీయ బ్యాంకులో ఆధార్, భూమి పత్రాలు, ఫోటోతో KCC కోసం దరఖాస్తు చేయండి." },
    },
  },
  {
    id: 10,
    category: "loan",
    link: "/schemes",
    content: {
      en: { question: "What loans are available for farmers?", answer: "KCC for crop loans, PMEGP for self-employment, and dairy/equipment loans via NABARD." },
      hi: { question: "किसानों के लिए कौन से ऋण उपलब्ध हैं?", answer: "फसल के लिए KCC, स्वरोज़गार के लिए PMEGP, डेयरी/उपकरण के लिए NABARD ऋण।" },
      kn: { question: "ರೈತರಿಗೆ ಯಾವ ಸಾಲಗಳು ಲಭ್ಯವಿವೆ?", answer: "ಬೆಳೆಗೆ KCC, ಸ್ವಯಂ ಉದ್ಯೋಗಕ್ಕೆ PMEGP, ಡೈರಿ/ಉಪಕರಣಕ್ಕೆ NABARD ಸಾಲ." },
      ta: { question: "விவசாயிகளுக்கு என்ன கடன்கள் கிடைக்கும்?", answer: "பயிருக்கு KCC, சுயதொழிலுக்கு PMEGP, பால்/கருவிக்கு NABARD கடன்." },
      te: { question: "రైతులకు ఏ రుణాలు అందుబాటులో ఉన్నాయి?", answer: "పంటకు KCC, స్వయం ఉపాధికి PMEGP, పాడి/పరికరాలకు NABARD రుణాలు." },
    },
  },
];
