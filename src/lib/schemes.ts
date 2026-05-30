import type { LangCode } from "@/lib/language";

export type SchemeType = "subsidy" | "loan" | "insurance";

export interface SchemeContent {
  name: string;
  /** Short bullet points — keep each one a single simple line. */
  bullets: string[];
  /** "Who can apply?" — one short line. */
  eligibility: string;
}

export interface Scheme {
  id: string;
  type: SchemeType;
  /** Per-language content. Falls back to English if missing. */
  content: Record<LangCode, SchemeContent>;
}

export const SCHEMES: Scheme[] = [
  {
    id: "pm-kisan",
    type: "subsidy",
    content: {
      en: {
        name: "PM-KISAN",
        bullets: [
          "Get ₹6,000 yearly income support",
          "Paid in 3 equal instalments",
          "Money sent directly to bank account",
        ],
        eligibility: "Small & marginal land-owning farmers.",
      },
      hi: {
        name: "पीएम-किसान",
        bullets: [
          "हर साल ₹6,000 की मदद",
          "3 बराबर किश्तों में मिलती है",
          "सीधे बैंक खाते में पैसा",
        ],
        eligibility: "छोटे और सीमांत किसान.",
      },
      kn: {
        name: "ಪಿಎಂ-ಕಿಸಾನ್",
        bullets: [
          "ವರ್ಷಕ್ಕೆ ₹6,000 ಆದಾಯ ಸಹಾಯ",
          "3 ಸಮಾನ ಕಂತುಗಳಲ್ಲಿ ಪಾವತಿ",
          "ನೇರ ಬ್ಯಾಂಕ್ ಖಾತೆಗೆ ಹಣ",
        ],
        eligibility: "ಸಣ್ಣ ಮತ್ತು ಸೀಮಾಂತ ರೈತರು.",
      },
      ta: {
        name: "பிஎம்-கிசான்",
        bullets: [
          "ஆண்டுக்கு ₹6,000 வருமான உதவி",
          "3 சம தவணைகளில் வழங்கப்படும்",
          "நேரடி வங்கிக் கணக்கில் பணம்",
        ],
        eligibility: "சிறு மற்றும் குறு விவசாயிகள்.",
      },
      te: {
        name: "పీఎం-కిసాన్",
        bullets: [
          "సంవత్సరానికి ₹6,000 ఆదాయ సహాయం",
          "3 సమాన వాయిదాల్లో చెల్లింపు",
          "నేరుగా బ్యాంక్ ఖాతాకు డబ్బు",
        ],
        eligibility: "చిన్న మరియు సన్నకారు రైతులు.",
      },
    },
  },
  {
    id: "pmfby",
    type: "insurance",
    content: {
      en: {
        name: "PMFBY — Crop Insurance",
        bullets: [
          "Low premium crop insurance",
          "Covers loss from rain, drought, pests",
          "Claim paid directly to bank",
        ],
        eligibility: "All farmers growing notified crops.",
      },
      hi: {
        name: "पीएमएफबीवाई — फसल बीमा",
        bullets: [
          "बहुत कम प्रीमियम पर फसल बीमा",
          "बारिश, सूखा, कीटों से नुकसान कवर",
          "क्लेम सीधे बैंक खाते में",
        ],
        eligibility: "अधिसूचित फसल उगाने वाले सभी किसान.",
      },
      kn: {
        name: "ಪಿಎಂಎಫ್‌ಬಿವೈ — ಬೆಳೆ ವಿಮೆ",
        bullets: [
          "ಕಡಿಮೆ ಪ್ರೀಮಿಯಂನಲ್ಲಿ ಬೆಳೆ ವಿಮೆ",
          "ಮಳೆ, ಬರ, ಕೀಟ ಹಾನಿ ಒಳಗೊಂಡಿದೆ",
          "ಕ್ಲೈಮ್ ನೇರ ಬ್ಯಾಂಕಿಗೆ",
        ],
        eligibility: "ಸೂಚಿತ ಬೆಳೆ ಬೆಳೆಯುವ ಎಲ್ಲ ರೈತರು.",
      },
      ta: {
        name: "பிஎம்எஃப்பிஒய் — பயிர் காப்பீடு",
        bullets: [
          "மிகக் குறைந்த பிரீமியம்",
          "மழை, வறட்சி, பூச்சி சேதத்தை மறைக்கும்",
          "கிளைம் நேரடி வங்கிக் கணக்கில்",
        ],
        eligibility: "அறிவிக்கப்பட்ட பயிர் வளர்க்கும் அனைத்து விவசாயிகளும்.",
      },
      te: {
        name: "పీఎంఎఫ్‌బీవై — పంట బీమా",
        bullets: [
          "తక్కువ ప్రీమియంతో పంట బీమా",
          "వర్షం, కరువు, పురుగుల నష్టం కవర్",
          "క్లెయిమ్ నేరుగా బ్యాంకుకు",
        ],
        eligibility: "నోటిఫై చేసిన పంటలు పండించే అన్ని రైతులు.",
      },
    },
  },
  {
    id: "kcc",
    type: "loan",
    content: {
      en: {
        name: "Kisan Credit Card (KCC)",
        bullets: [
          "Easy short-term farm loan",
          "Low interest — only 4% with on-time repay",
          "Use for seeds, fertilizer, pesticides",
        ],
        eligibility: "Farmers, tenant farmers & sharecroppers.",
      },
      hi: {
        name: "किसान क्रेडिट कार्ड (केसीसी)",
        bullets: [
          "खेती के लिए आसान छोटा कर्ज़",
          "समय पर चुकाने पर सिर्फ 4% ब्याज",
          "बीज, खाद, दवा के लिए उपयोग",
        ],
        eligibility: "किसान, बटाईदार और किरायेदार किसान.",
      },
      kn: {
        name: "ಕಿಸಾನ್ ಕ್ರೆಡಿಟ್ ಕಾರ್ಡ್ (ಕೆಸಿಸಿ)",
        bullets: [
          "ಕೃಷಿಗಾಗಿ ಸುಲಭ ಅಲ್ಪಾವಧಿ ಸಾಲ",
          "ಸಮಯಕ್ಕೆ ಮರುಪಾವತಿಸಿದರೆ ಕೇವಲ 4% ಬಡ್ಡಿ",
          "ಬೀಜ, ಗೊಬ್ಬರ, ಕೀಟನಾಶಕಕ್ಕೆ ಬಳಸಿ",
        ],
        eligibility: "ರೈತರು, ಬಾಡಿಗೆದಾರ ರೈತರು.",
      },
      ta: {
        name: "கிசான் கிரெடிட் கார்டு (KCC)",
        bullets: [
          "விவசாயத்திற்கு எளிய குறுகிய கால கடன்",
          "சரியான நேரத்தில் திருப்பினால் வெறும் 4% வட்டி",
          "விதை, உரம், மருந்துக்கு பயன்படுத்தலாம்",
        ],
        eligibility: "விவசாயிகள், குத்தகை விவசாயிகள்.",
      },
      te: {
        name: "కిసాన్ క్రెడిట్ కార్డ్ (KCC)",
        bullets: [
          "వ్యవసాయానికి సులభ స్వల్పకాలిక రుణం",
          "సమయానికి తిరిగి చెల్లిస్తే కేవలం 4% వడ్డీ",
          "విత్తనాలు, ఎరువులు, మందులకు వాడండి",
        ],
        eligibility: "రైతులు, కౌలు రైతులు.",
      },
    },
  },
  {
    id: "pmegp",
    type: "loan",
    content: {
      en: {
        name: "PMEGP — Self-Employment Loan",
        bullets: [
          "Loan to start small farm business",
          "Up to 35% government subsidy",
          "For dairy, poultry, food processing",
        ],
        eligibility: "Adults 18+ starting a new rural unit.",
      },
      hi: {
        name: "पीएमईजीपी — स्वरोज़गार ऋण",
        bullets: [
          "छोटे कृषि व्यवसाय के लिए कर्ज़",
          "35% तक सरकारी सब्सिडी",
          "डेयरी, मुर्गीपालन, फूड प्रोसेसिंग के लिए",
        ],
        eligibility: "18+ उम्र के नए ग्रामीण उद्यमी.",
      },
      kn: {
        name: "ಪಿಎಂಇಜಿಪಿ — ಸ್ವಯಂ ಉದ್ಯೋಗ ಸಾಲ",
        bullets: [
          "ಸಣ್ಣ ಕೃಷಿ ಉದ್ಯಮಕ್ಕೆ ಸಾಲ",
          "35%ವರೆಗೆ ಸರ್ಕಾರಿ ಸಬ್ಸಿಡಿ",
          "ಡೈರಿ, ಕೋಳಿ, ಆಹಾರ ಸಂಸ್ಕರಣೆಗೆ",
        ],
        eligibility: "18+ ವಯಸ್ಸಿನ ಹೊಸ ಗ್ರಾಮೀಣ ಉದ್ಯಮಿಗಳು.",
      },
      ta: {
        name: "பிஎம்இஜிபி — சுய தொழில் கடன்",
        bullets: [
          "சிறு விவசாய தொழிலுக்கு கடன்",
          "35% வரை அரசு மானியம்",
          "பால், கோழி, உணவு பதப்படுத்தலுக்கு",
        ],
        eligibility: "18+ வயது புதிய கிராமப்புற தொழில்முனைவோர்.",
      },
      te: {
        name: "పీఎంఈజీపీ — స్వయం ఉపాధి రుణం",
        bullets: [
          "చిన్న వ్యవసాయ వ్యాపారానికి రుణం",
          "35% వరకు ప్రభుత్వ సబ్సిడీ",
          "డెయిరీ, కోడి, ఆహార ప్రాసెసింగ్‌కు",
        ],
        eligibility: "18+ వయసు కొత్త గ్రామీణ ఔత్సాహికులు.",
      },
    },
  },
  {
    id: "pmksy",
    type: "subsidy",
    content: {
      en: {
        name: "PMKSY — Irrigation Support",
        bullets: [
          "Subsidy for drip & sprinkler systems",
          "Save water — “Per Drop More Crop”",
          "Helps grow more with less water",
        ],
        eligibility: "All farmers with cultivable land.",
      },
      hi: {
        name: "पीएमकेएसवाई — सिंचाई योजना",
        bullets: [
          "ड्रिप और स्प्रिंकलर पर सब्सिडी",
          "पानी बचाएं — “हर बूँद, अधिक फसल”",
          "कम पानी में ज़्यादा पैदावार",
        ],
        eligibility: "खेती योग्य ज़मीन वाले सभी किसान.",
      },
      kn: {
        name: "ಪಿಎಂಕೆಎಸ್‌ವೈ — ನೀರಾವರಿ ಯೋಜನೆ",
        bullets: [
          "ಡ್ರಿಪ್ ಮತ್ತು ಸ್ಪ್ರಿಂಕ್ಲರ್‌ಗೆ ಸಬ್ಸಿಡಿ",
          "ನೀರು ಉಳಿಸಿ — “ಪ್ರತಿ ಹನಿ, ಹೆಚ್ಚು ಬೆಳೆ”",
          "ಕಡಿಮೆ ನೀರಿನಲ್ಲಿ ಹೆಚ್ಚು ಬೆಳೆ",
        ],
        eligibility: "ಕೃಷಿಯೋಗ್ಯ ಭೂಮಿಯಿರುವ ಎಲ್ಲ ರೈತರು.",
      },
      ta: {
        name: "பிஎம்கேஎஸ்ஒய் — பாசன திட்டம்",
        bullets: [
          "சொட்டு, தெளிப்பு பாசனத்திற்கு மானியம்",
          "தண்ணீர் சேமிக்கவும் — “ஒவ்வொரு துளியும், அதிக பயிர்”",
          "குறைந்த தண்ணீரில் அதிக விளைச்சல்",
        ],
        eligibility: "சாகுபடி நிலம் உள்ள அனைத்து விவசாயிகளும்.",
      },
      te: {
        name: "పీఎంకేఎస్‌వై — నీటిపారుదల పథకం",
        bullets: [
          "డ్రిప్, స్ప్రింక్లర్‌కు సబ్సిడీ",
          "నీరు ఆదా చేయండి — “ప్రతి చుక్క, ఎక్కువ పంట”",
          "తక్కువ నీటితో ఎక్కువ పంట",
        ],
        eligibility: "సాగుయోగ్యమైన భూమి ఉన్న అన్ని రైతులు.",
      },
    },
  },
  {
    id: "soil-health",
    type: "subsidy",
    content: {
      en: {
        name: "Soil Health Card",
        bullets: [
          "Free soil testing",
          "Get advice on right fertilizer",
          "Improves yield, saves cost",
        ],
        eligibility: "All farmers — free of cost.",
      },
      hi: {
        name: "मृदा स्वास्थ्य कार्ड",
        bullets: [
          "मुफ्त मिट्टी जाँच",
          "सही खाद की सलाह",
          "पैदावार बढ़े, लागत घटे",
        ],
        eligibility: "सभी किसान — निःशुल्क.",
      },
      kn: {
        name: "ಮಣ್ಣು ಆರೋಗ್ಯ ಕಾರ್ಡ್",
        bullets: [
          "ಉಚಿತ ಮಣ್ಣು ಪರೀಕ್ಷೆ",
          "ಸರಿಯಾದ ಗೊಬ್ಬರಗಳ ಸಲಹೆ",
          "ಇಳುವರಿ ಹೆಚ್ಚಳ, ವೆಚ್ಚ ಉಳಿತಾಯ",
        ],
        eligibility: "ಎಲ್ಲ ರೈತರು — ಉಚಿತ.",
      },
      ta: {
        name: "மண் ஆரோக்கிய அட்டை",
        bullets: [
          "இலவச மண் பரிசோதனை",
          "சரியான உரத்திற்கான ஆலோசனை",
          "விளைச்சல் அதிகரிக்கும், செலவு குறையும்",
        ],
        eligibility: "அனைத்து விவசாயிகளும் — இலவசம்.",
      },
      te: {
        name: "నేల ఆరోగ్య కార్డు",
        bullets: [
          "ఉచిత నేల పరీక్ష",
          "సరైన ఎరువుల సలహా",
          "దిగుబడి పెరుగుతుంది, ఖర్చు తగ్గుతుంది",
        ],
        eligibility: "అన్ని రైతులు — ఉచితం.",
      },
    },
  },
  {
    id: "farm-equipment",
    type: "subsidy",
    content: {
      en: {
        name: "Farm Equipment Subsidy (SMAM)",
        bullets: [
          "Subsidy on tractors, tillers, tools",
          "Up to 50% off for small farmers",
          "Modern tools, less hard work",
        ],
        eligibility: "Individual farmers and FPO/SHG groups.",
      },
      hi: {
        name: "कृषि यंत्र सब्सिडी (SMAM)",
        bullets: [
          "ट्रैक्टर, टिलर, यंत्रों पर सब्सिडी",
          "छोटे किसानों को 50% तक छूट",
          "आधुनिक यंत्र, कम मेहनत",
        ],
        eligibility: "व्यक्तिगत किसान और एफपीओ/एसएचजी समूह.",
      },
      kn: {
        name: "ಕೃಷಿ ಯಂತ್ರ ಸಬ್ಸಿಡಿ (SMAM)",
        bullets: [
          "ಟ್ರ್ಯಾಕ್ಟರ್, ಟಿಲ್ಲರ್, ಉಪಕರಣಗಳಿಗೆ ಸಬ್ಸಿಡಿ",
          "ಸಣ್ಣ ರೈತರಿಗೆ 50%ವರೆಗೆ ರಿಯಾಯಿತಿ",
          "ಆಧುನಿಕ ಉಪಕರಣ, ಕಡಿಮೆ ಶ್ರಮ",
        ],
        eligibility: "ವೈಯಕ್ತಿಕ ರೈತರು ಮತ್ತು ಎಫ್‌ಪಿಒ/ಎಸ್‌ಎಚ್‌ಜಿ ಗುಂಪುಗಳು.",
      },
      ta: {
        name: "விவசாய கருவி மானியம் (SMAM)",
        bullets: [
          "டிராக்டர், டில்லர், கருவிகளுக்கு மானியம்",
          "சிறு விவசாயிகளுக்கு 50% வரை தள்ளுபடி",
          "நவீன கருவிகள், குறைந்த உழைப்பு",
        ],
        eligibility: "தனி விவசாயிகள் மற்றும் FPO/SHG குழுக்கள்.",
      },
      te: {
        name: "వ్యవసాయ పరికరాల సబ్సిడీ (SMAM)",
        bullets: [
          "ట్రాక్టర్, టిల్లర్, పరికరాలపై సబ్సిడీ",
          "చిన్న రైతులకు 50% వరకు రాయితీ",
          "ఆధునిక పరికరాలు, తక్కువ శ్రమ",
        ],
        eligibility: "వ్యక్తిగత రైతులు మరియు FPO/SHG గ్రూపులు.",
      },
    },
  },
  {
    id: "solar-pump",
    type: "subsidy",
    content: {
      en: {
        name: "PM-KUSUM — Solar Pump Subsidy",
        bullets: [
          "Up to 60% subsidy on solar pumps",
          "Save on diesel & electricity bills",
          "Sell extra solar power to grid",
        ],
        eligibility: "All farmers & farmer groups.",
      },
      hi: {
        name: "पीएम-कुसुम — सोलर पंप सब्सिडी",
        bullets: [
          "सोलर पंप पर 60% तक सब्सिडी",
          "डीज़ल और बिजली बिल बचाएं",
          "अतिरिक्त बिजली ग्रिड को बेचें",
        ],
        eligibility: "सभी किसान और किसान समूह.",
      },
      kn: {
        name: "ಪಿಎಂ-ಕುಸುಮ್ — ಸೌರ ಪಂಪ್ ಸಬ್ಸಿಡಿ",
        bullets: [
          "ಸೌರ ಪಂಪ್‌ಗೆ 60%ವರೆಗೆ ಸಬ್ಸಿಡಿ",
          "ಡೀಸೆಲ್, ವಿದ್ಯುತ್ ಬಿಲ್ ಉಳಿಸಿ",
          "ಹೆಚ್ಚುವರಿ ವಿದ್ಯುತ್ ಗ್ರಿಡ್‌ಗೆ ಮಾರಿ",
        ],
        eligibility: "ಎಲ್ಲ ರೈತರು ಮತ್ತು ರೈತ ಗುಂಪುಗಳು.",
      },
      ta: {
        name: "பிஎம்-குசும் — சூரிய பம்ப் மானியம்",
        bullets: [
          "சூரிய பம்புக்கு 60% வரை மானியம்",
          "டீசல், மின்சார கட்டணம் சேமிக்கவும்",
          "கூடுதல் மின்சாரத்தை கிரிட்டுக்கு விற்கவும்",
        ],
        eligibility: "அனைத்து விவசாயிகள் மற்றும் குழுக்கள்.",
      },
      te: {
        name: "పీఎం-కుసుమ్ — సోలార్ పంప్ సబ్సిడీ",
        bullets: [
          "సోలార్ పంపుపై 60% వరకు సబ్సిడీ",
          "డీజిల్, కరెంట్ బిల్లు ఆదా",
          "అదనపు విద్యుత్ గ్రిడ్‌కు అమ్మండి",
        ],
        eligibility: "అన్ని రైతులు మరియు రైతు సమూహాలు.",
      },
    },
  },
  {
    id: "dairy-farming",
    type: "subsidy",
    content: {
      en: {
        name: "Dairy Farming Subsidy (DEDS)",
        bullets: [
          "25% subsidy (33% for SC/ST) on dairy units",
          "Help to buy cows, buffaloes, equipment",
          "Boost milk income at home",
        ],
        eligibility: "Farmers, SHGs, dairy cooperatives.",
      },
      hi: {
        name: "डेयरी फार्मिंग सब्सिडी (DEDS)",
        bullets: [
          "डेयरी पर 25% सब्सिडी (एससी/एसटी को 33%)",
          "गाय, भैंस, उपकरण खरीदने में मदद",
          "घर पर दूध से अच्छी कमाई",
        ],
        eligibility: "किसान, एसएचजी, डेयरी सहकारी समितियां.",
      },
      kn: {
        name: "ಡೈರಿ ಫಾರ್ಮಿಂಗ್ ಸಬ್ಸಿಡಿ (DEDS)",
        bullets: [
          "ಡೈರಿ ಘಟಕಗಳಿಗೆ 25% ಸಬ್ಸಿಡಿ (SC/STಗೆ 33%)",
          "ಹಸು, ಎಮ್ಮೆ, ಉಪಕರಣ ಖರೀದಿಗೆ ಸಹಾಯ",
          "ಮನೆಯಲ್ಲೇ ಹಾಲಿನಿಂದ ಆದಾಯ",
        ],
        eligibility: "ರೈತರು, SHGಗಳು, ಡೈರಿ ಸಹಕಾರಿ.",
      },
      ta: {
        name: "பால்வள மானியம் (DEDS)",
        bullets: [
          "பால் பண்ணைக்கு 25% மானியம் (SC/STக்கு 33%)",
          "மாடு, எருமை, கருவி வாங்க உதவி",
          "வீட்டிலேயே பாலில் வருமானம்",
        ],
        eligibility: "விவசாயிகள், SHG, பால் கூட்டுறவு.",
      },
      te: {
        name: "డెయిరీ ఫార్మింగ్ సబ్సిడీ (DEDS)",
        bullets: [
          "డెయిరీపై 25% సబ్సిడీ (SC/STకి 33%)",
          "ఆవు, గేదె, పరికరాలు కొనడానికి సహాయం",
          "ఇంట్లోనే పాల ద్వారా ఆదాయం",
        ],
        eligibility: "రైతులు, SHGలు, డెయిరీ సహకార సంఘాలు.",
      },
    },
  },
  {
    id: "nabard",
    type: "subsidy",
    content: {
      en: {
        name: "NABARD Subsidy Scheme",
        bullets: [
          "Subsidy for storage, cold rooms, agri units",
          "Easy bank loan with NABARD support",
          "Helps build farm infrastructure",
        ],
        eligibility: "Farmers, FPOs, agri-entrepreneurs.",
      },
      hi: {
        name: "नाबार्ड सब्सिडी योजना",
        bullets: [
          "गोदाम, कोल्ड रूम, कृषि यूनिट पर सब्सिडी",
          "नाबार्ड के सहयोग से आसान बैंक ऋण",
          "खेती की सुविधाएं बनाने में मदद",
        ],
        eligibility: "किसान, एफपीओ, कृषि उद्यमी.",
      },
      kn: {
        name: "ನಬಾರ್ಡ್ ಸಬ್ಸಿಡಿ ಯೋಜನೆ",
        bullets: [
          "ಉಗ್ರಾಣ, ಶೀತಲ ಕೋಣೆ, ಕೃಷಿ ಘಟಕಕ್ಕೆ ಸಬ್ಸಿಡಿ",
          "ನಬಾರ್ಡ್ ಬೆಂಬಲದೊಂದಿಗೆ ಸುಲಭ ಸಾಲ",
          "ಕೃಷಿ ಮೂಲಸೌಕರ್ಯ ನಿರ್ಮಾಣಕ್ಕೆ ಸಹಾಯ",
        ],
        eligibility: "ರೈತರು, FPO, ಕೃಷಿ ಉದ್ಯಮಿಗಳು.",
      },
      ta: {
        name: "நபார்டு மானியத் திட்டம்",
        bullets: [
          "கிடங்கு, குளிர்சாதன அறை, விவசாய அலகுக்கு மானியம்",
          "நபார்டு உதவியுடன் எளிய வங்கி கடன்",
          "விவசாய உள்கட்டமைப்பை உருவாக்க உதவி",
        ],
        eligibility: "விவசாயிகள், FPO, விவசாய தொழில்முனைவோர்.",
      },
      te: {
        name: "నాబార్డ్ సబ్సిడీ పథకం",
        bullets: [
          "గోడౌన్, కోల్డ్ రూమ్, వ్యవసాయ యూనిట్‌కు సబ్సిడీ",
          "నాబార్డ్ సహాయంతో సులభ బ్యాంక్ రుణం",
          "వ్యవసాయ మౌలిక సదుపాయాలకు సహాయం",
        ],
        eligibility: "రైతులు, FPO, వ్యవసాయ ఔత్సాహికులు.",
      },
    },
  },
  ...buildExtraSchemes(),
];

function en(
  name: string,
  bullets: string[],
  eligibility: string,
): Record<LangCode, SchemeContent> {
  const c: SchemeContent = { name, bullets, eligibility };
  return { en: c, hi: c, kn: c, ta: c, te: c };
}

function buildExtraSchemes(): Scheme[] {
  return [
    // ===== LOANS =====
    { id: "tractor-loan", type: "loan", content: en("Tractor Loan",
      ["Loan to buy new or used tractors", "Repay over 5–9 years", "Low EMI via nationalised & co-op banks"],
      "Farmers with min. 2 acres of cultivable land.") },
    { id: "agri-gold-loan", type: "loan", content: en("Agriculture Gold Loan",
      ["Quick loan against gold ornaments", "Lower interest than personal loans", "Instant approval at most banks"],
      "Any farmer pledging eligible gold.") },
    { id: "dairy-farm-loan", type: "loan", content: en("Dairy Farm Loan",
      ["Funds for cows, buffaloes, sheds, equipment", "Long repayment up to 7 years", "Linked with NABARD refinance"],
      "Farmers, SHGs and dairy entrepreneurs.") },
    { id: "poultry-farm-loan", type: "loan", content: en("Poultry Farm Loan",
      ["For broiler, layer & hatchery units", "Covers sheds, birds, feed & equipment", "Subsidy-linked through NABARD"],
      "Farmers and rural entrepreneurs.") },
    { id: "fisheries-loan", type: "loan", content: en("Fisheries Loan (PMMSY)",
      ["Loan for fish ponds, hatcheries, cages", "Up to 60% subsidy for women/SC/ST", "Boats, nets & cold chain covered"],
      "Fish farmers, SHGs and FPOs.") },
    { id: "solar-pump-loan", type: "loan", content: en("Solar Pump Loan",
      ["Loan to install solar irrigation pumps", "Linked with PM-KUSUM subsidy", "Save on diesel and power bills"],
      "All farmers with cultivable land.") },
    { id: "crop-production-loan", type: "loan", content: en("Crop Production Loan",
      ["Short-term loan for crop expenses", "Up to ₹3 lakh at 4% with on-time repay", "Covers seeds, fertilizer, pesticides, labour"],
      "Farmers cultivating notified crops.") },
    { id: "farm-mech-loan", type: "loan", content: en("Farm Mechanization Loan",
      ["Buy power tillers, harvesters, sprayers", "Linked with SMAM subsidy", "Reduces labour cost and time"],
      "Individual farmers and FPOs.") },
    { id: "warehouse-loan", type: "loan", content: en("Warehouse / Godown Loan",
      ["Loan to build storage & cold storage", "Linked with NABARD subsidy up to 33%", "Avoid distress sale of produce"],
      "Farmers, FPOs, traders, co-operatives.") },
    { id: "horticulture-loan", type: "loan", content: en("Horticulture Loan (MIDH)",
      ["For orchards, nurseries & polyhouses", "Subsidy under Mission for Integrated Horticulture", "Long gestation repayment terms"],
      "Horticulture farmers and growers.") },

    // ===== SUBSIDIES =====
    { id: "fertilizer-subsidy", type: "subsidy", content: en("Fertilizer Subsidy (DBT)",
      ["Urea & NPK sold at subsidised price", "Subsidy paid directly to companies", "Buy with Aadhaar at PoS shops"],
      "All farmers buying from authorised retailers.") },
    { id: "drip-subsidy", type: "subsidy", content: en("Drip Irrigation Subsidy",
      ["Up to 55% subsidy for small farmers", "Saves 40–60% water", "Higher yield with less labour"],
      "Farmers with cultivable land & water source.") },
    { id: "organic-farming-subsidy", type: "subsidy", content: en("Organic Farming Subsidy (PKVY)",
      ["₹50,000/ha over 3 years", "Free organic certification support", "Cluster-based training & inputs"],
      "Farmers in PKVY clusters / FPOs.") },
    { id: "seed-subsidy", type: "subsidy", content: en("Seed Subsidy",
      ["Certified seeds at subsidised price", "Higher subsidy for SC/ST farmers", "Available via state agri departments"],
      "All farmers — through state seed corporations.") },
    { id: "greenhouse-subsidy", type: "subsidy", content: en("Greenhouse / Polyhouse Subsidy",
      ["Up to 50% subsidy under MIDH", "Grow high-value crops year-round", "Protects crops from weather damage"],
      "Farmers with at least 0.25 acre land.") },
    { id: "vermicompost-subsidy", type: "subsidy", content: en("Vermicompost Subsidy",
      ["50% subsidy on vermicompost units", "Reduces fertilizer cost", "Improves soil health naturally"],
      "All farmers — through state horticulture dept.") },
    { id: "cold-storage-subsidy", type: "subsidy", content: en("Cold Storage Subsidy",
      ["35% subsidy (50% in hilly/NE areas)", "Reduces post-harvest losses", "Funded by NHB / MIDH"],
      "Farmers, FPOs, co-operatives, entrepreneurs.") },

    // ===== INSURANCE =====
    { id: "crop-insurance", type: "insurance", content: en("Crop Insurance",
      ["Covers natural calamity & pest loss", "Low farmer premium share (1.5%–2%)", "Quick claim via bank account"],
      "All farmers growing notified crops.") },
    { id: "livestock-insurance", type: "insurance", content: en("Livestock Insurance",
      ["Covers cows, buffaloes, sheep, goats", "Up to 50% premium subsidy", "Tagged animals insured at market value"],
      "All livestock owners.") },
    { id: "poultry-insurance", type: "insurance", content: en("Poultry Insurance",
      ["Covers death from disease & accidents", "Premium subsidy for small farmers", "Protects against epidemic loss"],
      "Poultry farmers and SHGs.") },
    { id: "tractor-insurance", type: "insurance", content: en("Tractor Insurance",
      ["Mandatory third-party + own-damage cover", "Protects against accident, fire, theft", "Renewable yearly"],
      "All tractor owners.") },
    { id: "wbcis", type: "insurance", content: en("Weather-Based Crop Insurance (WBCIS)",
      ["Claim based on rainfall/temperature data", "Faster payout — no field survey needed", "Covers horticulture & commercial crops"],
      "Farmers in notified WBCIS areas.") },
    { id: "farm-equipment-insurance", type: "insurance", content: en("Farm Equipment Insurance",
      ["Covers tillers, harvesters, sprayers", "Protection against fire, theft, accident", "Low annual premium"],
      "Owners of agri machinery.") },
    { id: "greenhouse-insurance", type: "insurance", content: en("Greenhouse / Polyhouse Insurance",
      ["Covers structure + crops inside", "Protection from storm, fire, hail", "Linked with MIDH greenhouse scheme"],
      "Greenhouse / polyhouse owners.") },
  ];
}

export function getSchemeContent(scheme: Scheme, lang: LangCode): SchemeContent {
  return scheme.content[lang] ?? scheme.content.en;
}
