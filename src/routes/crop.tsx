import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useMemo, useRef, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  Mic,
  MicOff,
  Send,
  Volume2,
  RotateCcw,
  Sprout,
  Bug,
  FlaskConical,
  ShieldAlert,
  Droplets,
  Mountain,
  CalendarDays,
  Leaf,
  Wheat,
  TrendingUp,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { TopBar } from "@/components/TopBar";
import { useLanguage } from "@/lib/language";
import { useAuth } from "@/lib/auth";
import { chatWithAi, type ChatMessage } from "@/lib/ai";
import { supabase } from "@/integrations/supabase/client";
import {
  cancelSpeak,
  getSpeechRecognitionCtor,
  isSpeechRecognitionSupported,
  isSpeechSynthesisSupported,
  speak,
  SPEECH_LOCALE,
  type SpeechRecognitionLike,
} from "@/lib/speech";
import type { LangCode } from "@/lib/language";

export const Route = createFileRoute("/crop")({
  component: CropHelpPage,
});

type Status = "idle" | "listening" | "thinking" | "error";

type ModuleKey =
  | "recommend"
  | "disease"
  | "fertilizer"
  | "pest"
  | "irrigation"
  | "soil"
  | "seasonal"
  | "organic"
  | "seed"
  | "yield";

type ModuleDef = {
  key: ModuleKey;
  icon: LucideIcon;
  gradient: string;
  ring: string;
  labels: Record<LangCode, { title: string; desc: string; prompt: string }>;
};

const MODULES: ModuleDef[] = [
  {
    key: "recommend",
    icon: Sprout,
    gradient: "from-emerald-400 to-green-600",
    ring: "ring-emerald-300/40",
    labels: {
      en: { title: "Crop Recommendation", desc: "Best crop for your land & season", prompt: "Recommend the best crop for my region this season. Consider soil type, climate, water availability, and market demand." },
      hi: { title: "फसल सिफारिश", desc: "आपकी ज़मीन के लिए सर्वोत्तम फसल", prompt: "मेरे क्षेत्र के लिए इस मौसम में सबसे अच्छी फसल सुझाएं। मिट्टी, जलवायु, पानी और बाज़ार को ध्यान में रखें।" },
      kn: { title: "ಬೆಳೆ ಶಿಫಾರಸು", desc: "ನಿಮ್ಮ ಭೂಮಿಗೆ ಉತ್ತಮ ಬೆಳೆ", prompt: "ನನ್ನ ಪ್ರದೇಶಕ್ಕೆ ಈ ಋತುವಿಗೆ ಉತ್ತಮ ಬೆಳೆ ಶಿಫಾರಸು ಮಾಡಿ. ಮಣ್ಣು, ಹವಾಮಾನ, ನೀರು, ಮಾರುಕಟ್ಟೆ ಪರಿಗಣಿಸಿ." },
      ta: { title: "பயிர் பரிந்துரை", desc: "உங்கள் நிலத்திற்கு சிறந்த பயிர்", prompt: "இந்த பருவத்திற்கு என் பகுதிக்கு சிறந்த பயிரை பரிந்துரைக்கவும். மண், காலநிலை, நீர், சந்தை பரிசீலிக்கவும்." },
      te: { title: "పంట సిఫారసు", desc: "మీ భూమికి ఉత్తమ పంట", prompt: "ఈ సీజన్‌లో నా ప్రాంతానికి ఉత్తమ పంటను సిఫారసు చేయండి. నేల, వాతావరణం, నీరు, మార్కెట్‌ను పరిగణించండి." },
    },
  },
  {
    key: "disease",
    icon: Bug,
    gradient: "from-rose-400 to-red-600",
    ring: "ring-rose-300/40",
    labels: {
      en: { title: "Plant Disease Detection", desc: "Identify & cure leaf diseases", prompt: "My crop leaves are showing spots and turning yellow. How do I identify the disease and treat it organically and chemically?" },
      hi: { title: "पौध रोग पहचान", desc: "पत्तों के रोग पहचानें", prompt: "मेरी फसल के पत्तों पर धब्बे हैं और पीले हो रहे हैं। रोग कैसे पहचानें और जैविक व रासायनिक उपचार बताएं।" },
      kn: { title: "ಸಸ್ಯ ರೋಗ ಪತ್ತೆ", desc: "ಎಲೆ ರೋಗಗಳನ್ನು ಗುರುತಿಸಿ", prompt: "ನನ್ನ ಬೆಳೆ ಎಲೆಗಳ ಮೇಲೆ ಚುಕ್ಕೆ ಬಂದು ಹಳದಿಯಾಗುತ್ತಿವೆ. ರೋಗ ಗುರುತಿಸಿ ಸಾವಯವ ಮತ್ತು ರಾಸಾಯನಿಕ ಚಿಕಿತ್ಸೆ ತಿಳಿಸಿ." },
      ta: { title: "தாவர நோய் கண்டறிதல்", desc: "இலை நோய்களை அடையாளம்", prompt: "என் பயிர் இலைகளில் புள்ளிகள் வந்து மஞ்சளாகின்றன. நோயை அடையாளம் கண்டு இயற்கை மற்றும் ரசாயன சிகிச்சை சொல்லுங்கள்." },
      te: { title: "మొక్క వ్యాధి గుర్తింపు", desc: "ఆకు వ్యాధులను గుర్తించండి", prompt: "నా పంట ఆకులపై మచ్చలు వచ్చి పసుపుగా మారుతున్నాయి. వ్యాధిని గుర్తించి సేంద్రియ, రసాయన చికిత్స చెప్పండి." },
    },
  },
  {
    key: "fertilizer",
    icon: FlaskConical,
    gradient: "from-amber-400 to-orange-600",
    ring: "ring-amber-300/40",
    labels: {
      en: { title: "Fertilizer Guide", desc: "Right NPK dose & timing", prompt: "Suggest the correct fertilizer schedule (NPK, urea, DAP) and dosage per acre for my crop, with timing for each growth stage." },
      hi: { title: "उर्वरक मार्गदर्शिका", desc: "सही NPK खुराक", prompt: "मेरी फसल के लिए सही उर्वरक कार्यक्रम (NPK, यूरिया, DAP) और प्रति एकड़ खुराक बताएं, प्रत्येक चरण के समय के साथ।" },
      kn: { title: "ರಸಗೊಬ್ಬರ ಮಾರ್ಗದರ್ಶಿ", desc: "ಸರಿಯಾದ NPK ಪ್ರಮಾಣ", prompt: "ನನ್ನ ಬೆಳೆಗೆ ಸರಿಯಾದ ರಸಗೊಬ್ಬರ ವೇಳಾಪಟ್ಟಿ (NPK, ಯೂರಿಯಾ, DAP) ಮತ್ತು ಎಕರೆಗೆ ಪ್ರಮಾಣ, ಪ್ರತಿ ಹಂತದ ಸಮಯ ತಿಳಿಸಿ." },
      ta: { title: "உர வழிகாட்டி", desc: "சரியான NPK அளவு", prompt: "என் பயிருக்கு சரியான உர அட்டவணை (NPK, யூரியா, DAP) மற்றும் ஏக்கருக்கு அளவை, ஒவ்வொரு வளர்ச்சி கட்டத்துடன் சொல்லுங்கள்." },
      te: { title: "ఎరువుల గైడ్", desc: "సరైన NPK మోతాదు", prompt: "నా పంటకు సరైన ఎరువు షెడ్యూల్ (NPK, యూరియా, DAP) మరియు ఎకరానికి మోతాదును, ప్రతి దశకు సమయంతో సూచించండి." },
    },
  },
  {
    key: "pest",
    icon: ShieldAlert,
    gradient: "from-purple-400 to-fuchsia-600",
    ring: "ring-purple-300/40",
    labels: {
      en: { title: "Pest Control", desc: "Safe pesticide & bio control", prompt: "What are the best safe pest control methods (organic and chemical) for common pests in my crop? Include neem-based and IPM strategies." },
      hi: { title: "कीट नियंत्रण", desc: "सुरक्षित कीटनाशक", prompt: "मेरी फसल में सामान्य कीटों के लिए सर्वोत्तम सुरक्षित कीट नियंत्रण विधियाँ (जैविक और रासायनिक) क्या हैं? नीम-आधारित और IPM रणनीतियाँ शामिल करें।" },
      kn: { title: "ಕೀಟ ನಿಯಂತ್ರಣ", desc: "ಸುರಕ್ಷಿತ ಕೀಟನಾಶಕ", prompt: "ನನ್ನ ಬೆಳೆಯ ಸಾಮಾನ್ಯ ಕೀಟಗಳಿಗೆ ಉತ್ತಮ ಸುರಕ್ಷಿತ ನಿಯಂತ್ರಣ ವಿಧಾನಗಳು (ಸಾವಯವ ಮತ್ತು ರಾಸಾಯನಿಕ) ಯಾವುವು? ಬೇವು ಆಧಾರಿತ ಮತ್ತು IPM ತಂತ್ರಗಳನ್ನು ಸೇರಿಸಿ." },
      ta: { title: "பூச்சி கட்டுப்பாடு", desc: "பாதுகாப்பான பூச்சிக்கொல்லி", prompt: "என் பயிரின் பொதுவான பூச்சிகளுக்கு சிறந்த பாதுகாப்பான கட்டுப்பாட்டு முறைகள் (இயற்கை மற்றும் ரசாயன) என்ன? வேப்பம் சார்ந்த மற்றும் IPM உத்திகளை சேர்க்கவும்." },
      te: { title: "పెస్ట్ నియంత్రణ", desc: "సురక్షిత పురుగుమందులు", prompt: "నా పంటలో సాధారణ పురుగులకు ఉత్తమ సురక్షిత నియంత్రణ పద్ధతులు (సేంద్రియ మరియు రసాయన) ఏమిటి? వేప ఆధారిత మరియు IPM వ్యూహాలను చేర్చండి." },
    },
  },
  {
    key: "irrigation",
    icon: Droplets,
    gradient: "from-sky-400 to-blue-600",
    ring: "ring-sky-300/40",
    labels: {
      en: { title: "Irrigation Tips", desc: "Save water, boost yield", prompt: "Give me water-saving irrigation tips (drip, sprinkler, furrow) for my crop and when to irrigate at each growth stage." },
      hi: { title: "सिंचाई सुझाव", desc: "पानी बचाएं, उपज बढ़ाएं", prompt: "मेरी फसल के लिए पानी बचाने वाली सिंचाई के सुझाव (ड्रिप, स्प्रिंकलर, फरो) और प्रत्येक चरण में कब सिंचाई करनी है, बताएं।" },
      kn: { title: "ನೀರಾವರಿ ಸಲಹೆಗಳು", desc: "ನೀರು ಉಳಿಸಿ, ಇಳುವರಿ ಹೆಚ್ಚಿಸಿ", prompt: "ನನ್ನ ಬೆಳೆಗೆ ನೀರು ಉಳಿಸುವ ನೀರಾವರಿ ಸಲಹೆಗಳು (ಡ್ರಿಪ್, ಸ್ಪ್ರಿಂಕ್ಲರ್, ಫರೋ) ಮತ್ತು ಪ್ರತಿ ಹಂತದಲ್ಲಿ ಯಾವಾಗ ನೀರು ಹಾಯಿಸಬೇಕು ತಿಳಿಸಿ." },
      ta: { title: "நீர்ப்பாசன குறிப்புகள்", desc: "நீர் சேமி, மகசூல் அதிகரி", prompt: "என் பயிருக்கு நீர் சேமிக்கும் பாசன குறிப்புகள் (சொட்டு, தெளிப்பு, வாய்க்கால்) மற்றும் ஒவ்வொரு கட்டத்திலும் எப்போது நீர் பாய்ச்ச வேண்டும் என்று சொல்லுங்கள்." },
      te: { title: "నీటిపారుదల చిట్కాలు", desc: "నీటిని ఆదా చేయండి", prompt: "నా పంటకు నీటిని ఆదా చేసే నీటిపారుదల చిట్కాలు (డ్రిప్, స్ప్రింక్లర్, ఫరో) మరియు ప్రతి దశలో ఎప్పుడు నీరు ఇవ్వాలో చెప్పండి." },
    },
  },
  {
    key: "soil",
    icon: Mountain,
    gradient: "from-stone-400 to-yellow-700",
    ring: "ring-stone-300/40",
    labels: {
      en: { title: "Soil Health", desc: "Test, fix & enrich your soil", prompt: "How do I test my soil health, read the soil health card, and improve fertility with organic matter and proper crop rotation?" },
      hi: { title: "मिट्टी स्वास्थ्य", desc: "मिट्टी की जाँच और सुधार", prompt: "मैं अपनी मिट्टी का स्वास्थ्य कैसे जाँचूं, मृदा स्वास्थ्य कार्ड कैसे पढ़ूं, और जैविक पदार्थ व फसल चक्र से उर्वरता कैसे बढ़ाऊं?" },
      kn: { title: "ಮಣ್ಣಿನ ಆರೋಗ್ಯ", desc: "ಮಣ್ಣನ್ನು ಪರೀಕ್ಷಿಸಿ ಸುಧಾರಿಸಿ", prompt: "ನನ್ನ ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಪರೀಕ್ಷಿಸುವುದು ಹೇಗೆ, ಮಣ್ಣಿನ ಆರೋಗ್ಯ ಕಾರ್ಡ್ ಓದುವುದು ಹೇಗೆ, ಸಾವಯವ ಮತ್ತು ಬೆಳೆ ತಿರುಗಣೆಯಿಂದ ಫಲವತ್ತತೆ ಸುಧಾರಿಸುವುದು ಹೇಗೆ?" },
      ta: { title: "மண் ஆரோக்கியம்", desc: "மண்ணை சோதி, மேம்படுத்து", prompt: "என் மண் ஆரோக்கியத்தை எவ்வாறு சோதிப்பது, மண் ஆரோக்கிய அட்டையை எவ்வாறு படிப்பது, இயற்கை பொருள் மற்றும் பயிர் சுழற்சியால் வளத்தை எவ்வாறு மேம்படுத்துவது?" },
      te: { title: "నేల ఆరోగ్యం", desc: "నేలను పరీక్షించి మెరుగుపరచండి", prompt: "నా నేల ఆరోగ్యాన్ని ఎలా పరీక్షించాలి, నేల ఆరోగ్య కార్డును ఎలా చదవాలి, సేంద్రియ పదార్థం మరియు పంట మార్పిడితో సారాన్ని ఎలా పెంచాలి?" },
    },
  },
  {
    key: "seasonal",
    icon: CalendarDays,
    gradient: "from-teal-400 to-cyan-600",
    ring: "ring-teal-300/40",
    labels: {
      en: { title: "Seasonal Crops", desc: "Kharif, Rabi & Zaid picks", prompt: "Which crops are best for the current season (Kharif/Rabi/Zaid) in India? Give sowing time, duration and expected yield." },
      hi: { title: "मौसमी फसलें", desc: "खरीफ, रबी, ज़ायद", prompt: "भारत में मौजूदा मौसम (खरीफ/रबी/ज़ायद) के लिए कौन सी फसलें सर्वोत्तम हैं? बुवाई का समय, अवधि और अपेक्षित उपज बताएं।" },
      kn: { title: "ಋತುಮಾನದ ಬೆಳೆಗಳು", desc: "ಮುಂಗಾರು, ಹಿಂಗಾರು, ಬೇಸಿಗೆ", prompt: "ಭಾರತದಲ್ಲಿ ಪ್ರಸ್ತುತ ಋತುವಿಗೆ (ಮುಂಗಾರು/ಹಿಂಗಾರು/ಬೇಸಿಗೆ) ಯಾವ ಬೆಳೆಗಳು ಉತ್ತಮ? ಬಿತ್ತನೆ ಸಮಯ, ಅವಧಿ, ನಿರೀಕ್ಷಿತ ಇಳುವರಿ ತಿಳಿಸಿ." },
      ta: { title: "பருவகால பயிர்கள்", desc: "காரிஃப், ரபி, ஜாயத்", prompt: "இந்தியாவில் தற்போதைய பருவத்திற்கு (காரிஃப்/ரபி/ஜாயத்) எந்த பயிர்கள் சிறந்தவை? விதைப்பு நேரம், காலம், எதிர்பார்க்கப்படும் மகசூல் சொல்லுங்கள்." },
      te: { title: "సీజనల్ పంటలు", desc: "ఖరీఫ్, రబీ, జైద్", prompt: "భారతదేశంలో ప్రస్తుత సీజన్‌కు (ఖరీఫ్/రబీ/జైద్) ఏ పంటలు ఉత్తమం? విత్తే సమయం, కాలం, ఆశించిన దిగుబడి చెప్పండి." },
    },
  },
  {
    key: "organic",
    icon: Leaf,
    gradient: "from-lime-400 to-green-700",
    ring: "ring-lime-300/40",
    labels: {
      en: { title: "Organic Farming", desc: "Compost, vermi & bio inputs", prompt: "Teach me organic farming basics: compost, vermicompost, jeevamrutha, bio-pesticides, and certification process in India." },
      hi: { title: "जैविक खेती", desc: "खाद, वर्मी, जैविक इनपुट", prompt: "जैविक खेती की मूल बातें सिखाएं: खाद, वर्मीकम्पोस्ट, जीवामृत, जैविक कीटनाशक और भारत में प्रमाणन प्रक्रिया।" },
      kn: { title: "ಸಾವಯವ ಕೃಷಿ", desc: "ಕಾಂಪೋಸ್ಟ್, ವರ್ಮಿ, ಜೀವಾಮೃತ", prompt: "ಸಾವಯವ ಕೃಷಿಯ ಮೂಲಗಳನ್ನು ಕಲಿಸಿ: ಕಾಂಪೋಸ್ಟ್, ವರ್ಮಿಕಾಂಪೋಸ್ಟ್, ಜೀವಾಮೃತ, ಜೈವಿಕ ಕೀಟನಾಶಕಗಳು ಮತ್ತು ಭಾರತದಲ್ಲಿ ಪ್ರಮಾಣೀಕರಣ ಪ್ರಕ್ರಿಯೆ." },
      ta: { title: "இயற்கை விவசாயம்", desc: "உரம், புழு உரம், ஜீவாமிர்தம்", prompt: "இயற்கை விவசாய அடிப்படைகளை கற்பியுங்கள்: உரம், மண்புழு உரம், ஜீவாமிர்தம், உயிரியக் கொல்லி, இந்தியாவில் சான்றிதழ் செயல்முறை." },
      te: { title: "సేంద్రియ వ్యవసాయం", desc: "కంపోస్ట్, వర్మి, జీవామృతం", prompt: "సేంద్రియ వ్యవసాయ ప్రాథమికాలను నేర్పండి: కంపోస్ట్, వర్మికంపోస్ట్, జీవామృతం, బయో-పెస్టిసైడ్స్ మరియు భారతదేశంలో సర్టిఫికేషన్ ప్రక్రియ." },
    },
  },
  {
    key: "seed",
    icon: Wheat,
    gradient: "from-yellow-400 to-amber-600",
    ring: "ring-yellow-300/40",
    labels: {
      en: { title: "Seed Selection", desc: "Hybrid vs native varieties", prompt: "How do I select the best seed variety (hybrid vs native) for my crop, and where can I buy certified seeds in India?" },
      hi: { title: "बीज चयन", desc: "हाइब्रिड बनाम देसी", prompt: "मैं अपनी फसल के लिए सबसे अच्छी बीज किस्म (हाइब्रिड बनाम देसी) कैसे चुनूं, और भारत में प्रमाणित बीज कहाँ खरीद सकता हूं?" },
      kn: { title: "ಬೀಜ ಆಯ್ಕೆ", desc: "ಹೈಬ್ರಿಡ್ ಅಥವಾ ದೇಸಿ", prompt: "ನನ್ನ ಬೆಳೆಗೆ ಉತ್ತಮ ಬೀಜ ತಳಿ (ಹೈಬ್ರಿಡ್ ಅಥವಾ ದೇಸಿ) ಆಯ್ಕೆ ಮಾಡುವುದು ಹೇಗೆ, ಭಾರತದಲ್ಲಿ ಪ್ರಮಾಣಿತ ಬೀಜ ಎಲ್ಲಿ ಸಿಗುತ್ತದೆ?" },
      ta: { title: "விதை தேர்வு", desc: "கலப்பினம் vs நாட்டு", prompt: "என் பயிருக்கு சிறந்த விதை வகையை (கலப்பினம் vs நாட்டு) எவ்வாறு தேர்வது, இந்தியாவில் சான்றளிக்கப்பட்ட விதைகளை எங்கே வாங்கலாம்?" },
      te: { title: "విత్తన ఎంపిక", desc: "హైబ్రిడ్ vs దేశీ", prompt: "నా పంటకు ఉత్తమ విత్తన రకాన్ని (హైబ్రిడ్ vs దేశీ) ఎలా ఎంచుకోవాలి, భారతదేశంలో సర్టిఫైడ్ విత్తనాలు ఎక్కడ కొనాలి?" },
    },
  },
  {
    key: "yield",
    icon: TrendingUp,
    gradient: "from-indigo-400 to-violet-600",
    ring: "ring-indigo-300/40",
    labels: {
      en: { title: "Yield Improvement", desc: "Proven tips to grow more", prompt: "Give me proven tips to improve crop yield: spacing, nutrition, micronutrients, weed control and post-harvest practices." },
      hi: { title: "उपज सुधार", desc: "अधिक उत्पादन के सुझाव", prompt: "फसल उपज बढ़ाने के सिद्ध सुझाव दें: दूरी, पोषण, सूक्ष्म पोषक तत्व, खरपतवार नियंत्रण और कटाई के बाद के उपाय।" },
      kn: { title: "ಇಳುವರಿ ಸುಧಾರಣೆ", desc: "ಹೆಚ್ಚು ಬೆಳೆಯಲು ಸಲಹೆಗಳು", prompt: "ಬೆಳೆ ಇಳುವರಿ ಹೆಚ್ಚಿಸಲು ಸಾಬೀತಾದ ಸಲಹೆಗಳನ್ನು ನೀಡಿ: ಅಂತರ, ಪೋಷಣೆ, ಸೂಕ್ಷ್ಮ ಪೋಷಕಾಂಶಗಳು, ಕಳೆ ನಿಯಂತ್ರಣ, ಕೊಯ್ಲಿನ ನಂತರದ ಅಭ್ಯಾಸಗಳು." },
      ta: { title: "மகசூல் மேம்பாடு", desc: "அதிக விளைச்சல் குறிப்புகள்", prompt: "பயிர் மகசூலை மேம்படுத்த நிரூபிக்கப்பட்ட குறிப்புகளை வழங்கவும்: இடைவெளி, ஊட்டச்சத்து, நுண்ணூட்டம், களைக் கட்டுப்பாடு, அறுவடைக்குப் பின் நடைமுறைகள்." },
      te: { title: "దిగుబడి మెరుగుదల", desc: "ఎక్కువ పండించే చిట్కాలు", prompt: "పంట దిగుబడిని మెరుగుపరచడానికి నిరూపితమైన చిట్కాలు ఇవ్వండి: అంతరం, పోషణ, సూక్ష్మపోషకాలు, కలుపు నియంత్రణ, పంట కోత తర్వాత పద్ధతులు." },
    },
  },
];

const PLACEHOLDER: Record<LangCode, string> = {
  en: "Ask your crop problem…",
  hi: "अपनी फसल समस्या पूछें…",
  kn: "ನಿಮ್ಮ ಬೆಳೆ ಸಮಸ್ಯೆ ಕೇಳಿ…",
  ta: "உங்கள் பயிர் பிரச்சினையை கேளுங்கள்…",
  te: "మీ పంట సమస్యను అడగండి…",
};

const HEADING: Record<LangCode, { title: string; subtitle: string; modules: string; empty: string }> = {
  en: { title: "Crop Help", subtitle: "AI-powered farming dashboard", modules: "Choose a topic", empty: "Pick a topic above or ask your own crop question." },
  hi: { title: "फसल सहायता", subtitle: "AI-संचालित खेती डैशबोर्ड", modules: "विषय चुनें", empty: "ऊपर से एक विषय चुनें या अपना प्रश्न पूछें।" },
  kn: { title: "ಬೆಳೆ ಸಹಾಯ", subtitle: "AI ಆಧಾರಿತ ಕೃಷಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್", modules: "ವಿಷಯ ಆಯ್ಕೆಮಾಡಿ", empty: "ಮೇಲಿನಿಂದ ವಿಷಯ ಆರಿಸಿ ಅಥವಾ ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಕೇಳಿ." },
  ta: { title: "பயிர் உதவி", subtitle: "AI விவசாய டாஷ்போர்டு", modules: "ஒரு தலைப்பை தேர்ந்தெடுக்கவும்", empty: "மேலே ஒரு தலைப்பை தேர்வு செய்யவும் அல்லது உங்கள் கேள்வியை கேளுங்கள்." },
  te: { title: "పంట సహాయం", subtitle: "AI ఆధారిత వ్యవసాయ డ్యాష్‌బోర్డ్", modules: "అంశాన్ని ఎంచుకోండి", empty: "పైన ఒక అంశాన్ని ఎంచుకోండి లేదా మీ ప్రశ్నను అడగండి." },
};

function CropHelpPage() {
  const { t, lang } = useLanguage();
  const { user } = useAuth();
  const locale = SPEECH_LOCALE[lang];
  const h = HEADING[lang];

  const [status, setStatus] = useState<Status>("idle");
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [input, setInput] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [activeModule, setActiveModule] = useState<ModuleKey | null>(null);

  const recognitionRef = useRef<SpeechRecognitionLike | null>(null);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  const voiceSupported = useMemo(() => isSpeechRecognitionSupported(), []);

  useEffect(() => {
    return () => {
      try {
        recognitionRef.current?.abort();
      } catch {
        /* ignore */
      }
      cancelSpeak();
    };
  }, []);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages, status]);

  const speakReply = (text: string) => {
    if (!isSpeechSynthesisSupported()) return;
    speak(text, locale);
  };

  const sendMessage = async (text: string, moduleKey?: ModuleKey) => {
    const trimmed = text.trim();
    if (!trimmed || status === "thinking") return;

    cancelSpeak();
    setErrorMsg("");
    if (moduleKey) setActiveModule(moduleKey);
    const userMsg: ChatMessage = { role: "user", content: trimmed };
    const nextHistory: ChatMessage[] = [...messages, userMsg];
    setMessages(nextHistory);
    setInput("");
    setStatus("thinking");

    if (user) {
      void supabase.from("chat_messages").insert({
        user_id: user.id, role: "user", content: trimmed, lang,
      });
    }

    try {
      const result = await chatWithAi({ messages: nextHistory, lang });
      const reply = result.reply;
      setMessages((prev) => [...prev, { role: "assistant", content: reply }]);
      setStatus("idle");
      setTimeout(() => speakReply(reply), 120);
      if (user) {
        void supabase.from("chat_messages").insert({
          user_id: user.id, role: "assistant", content: reply, lang,
        });
      }
    } catch (err) {
      console.error("[KrishiMitra] crop chat error", err);
      const msg = err instanceof Error ? err.message : t.aiError;
      setErrorMsg(msg);
      setStatus("error");
    }
  };

  const startListening = () => {
    if (!voiceSupported) {
      setErrorMsg(t.unsupported);
      setStatus("error");
      return;
    }
    const Ctor = getSpeechRecognitionCtor();
    if (!Ctor) {
      setErrorMsg(t.unsupported);
      setStatus("error");
      return;
    }
    cancelSpeak();
    setErrorMsg("");
    const recognition = new Ctor();
    recognitionRef.current = recognition;
    recognition.lang = locale;
    recognition.continuous = false;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;
    recognition.onstart = () => setStatus("listening");
    recognition.onresult = (event) => {
      const text = event.results[0]?.[0]?.transcript?.trim() ?? "";
      if (!text) {
        setErrorMsg(t.noSpeech);
        setStatus("error");
        return;
      }
      void sendMessage(text);
    };
    recognition.onerror = (event) => {
      const err = event.error;
      if (err === "not-allowed" || err === "service-not-allowed" || err === "audio-capture") {
        setErrorMsg(t.micDenied);
      } else if (err === "no-speech") {
        setErrorMsg(t.noSpeech);
      } else {
        setErrorMsg(t.tryAgain);
      }
      setStatus("error");
    };
    recognition.onend = () => {
      setStatus((prev) => (prev === "listening" ? "idle" : prev));
    };
    try {
      recognition.start();
    } catch {
      setErrorMsg(t.tryAgain);
      setStatus("error");
    }
  };

  const stopListening = () => {
    try {
      recognitionRef.current?.stop();
    } catch {
      /* ignore */
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const resetChat = () => {
    cancelSpeak();
    setMessages([]);
    setActiveModule(null);
    setErrorMsg("");
    setStatus("idle");
  };

  const isListening = status === "listening";
  const isThinking = status === "thinking";

  return (
    <div className="relative flex min-h-screen flex-col overflow-hidden bg-background">
      {/* Decorative agriculture-themed background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-emerald-400/20 blur-3xl" />
        <div className="absolute top-40 -right-24 h-96 w-96 rounded-full bg-lime-300/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-teal-300/15 blur-3xl" />
      </div>

      <TopBar />

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <div className="flex items-center justify-between">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 text-sm font-semibold text-foreground backdrop-blur transition hover:border-primary/40 hover:text-primary"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            {t.back}
          </Link>
          {messages.length > 0 && (
            <button
              type="button"
              onClick={resetChat}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-card/70 px-4 py-2 text-sm font-semibold text-muted-foreground backdrop-blur transition hover:border-primary/40 hover:text-primary"
            >
              <RotateCcw className="h-4 w-4" />
              {t.newChat}
            </button>
          )}
        </div>

        {/* Hero / search bar */}
        <section className="mt-6 text-center">
          <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-emerald-200/60 bg-emerald-50/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-emerald-700 backdrop-blur dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-emerald-300">
            <Sprout className="h-3.5 w-3.5" /> KrishiMitra AI
          </div>
          <h1 className="mt-3 font-display text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            {h.title}
          </h1>
          <p className="mx-auto mt-2 max-w-xl text-base text-muted-foreground">
            {h.subtitle}
          </p>

          <form
            onSubmit={handleSubmit}
            className="mx-auto mt-6 flex max-w-2xl items-center gap-2 rounded-full border border-white/40 bg-white/60 p-2 shadow-xl backdrop-blur-md dark:border-white/10 dark:bg-white/5"
          >
            <button
              type="button"
              onClick={isListening ? stopListening : startListening}
              disabled={isThinking || !voiceSupported}
              aria-label={isListening ? t.stop : t.tapMic}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full text-primary-foreground shadow-lg transition hover:scale-105 disabled:opacity-50"
              style={{ background: "var(--gradient-primary)" }}
            >
              {isListening ? <MicOff className="h-5 w-5" /> : <Mic className="h-5 w-5" />}
            </button>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={PLACEHOLDER[lang]}
              disabled={isThinking}
              className="flex-1 bg-transparent px-2 text-base text-foreground outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              disabled={!input.trim() || isThinking}
              aria-label={t.send}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground shadow-lg transition hover:opacity-90 disabled:opacity-40"
            >
              <Send className="h-5 w-5" />
            </button>
          </form>
        </section>

        {/* Module grid */}
        <section className="mt-10">
          <div className="mb-5 flex items-end justify-between">
            <h2 className="font-display text-xl font-bold tracking-tight text-foreground sm:text-2xl">
              {h.modules}
            </h2>
            <span className="hidden h-1 w-16 rounded-full bg-gradient-to-r from-emerald-400 to-green-600 sm:block" />
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {MODULES.map((m) => {
              const label = m.labels[lang];
              const Icon = m.icon;
              const active = activeModule === m.key;
              return (
                <button
                  key={m.key}
                  type="button"
                  onClick={() => sendMessage(label.prompt, m.key)}
                  disabled={isThinking}
                  className={`group relative flex flex-col items-start gap-3 overflow-hidden rounded-2xl border border-white/40 bg-white/50 p-4 text-left shadow-lg backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl disabled:opacity-60 disabled:hover:translate-y-0 dark:border-white/10 dark:bg-white/5 ${
                    active ? `ring-2 ring-offset-2 ring-offset-background ${m.ring}` : ""
                  }`}
                >
                  <span
                    aria-hidden
                    className={`absolute -right-8 -top-8 h-24 w-24 rounded-full bg-gradient-to-br ${m.gradient} opacity-20 blur-2xl transition group-hover:opacity-40`}
                  />
                  <span
                    className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${m.gradient} text-white shadow-md transition group-hover:scale-110`}
                  >
                    <Icon className="h-5 w-5" strokeWidth={2.25} />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-sm font-bold leading-tight text-foreground sm:text-base">
                      {label.title}
                    </span>
                    <span className="mt-0.5 block text-xs text-muted-foreground line-clamp-2">
                      {label.desc}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </section>

        {/* Chat / answer area */}
        <section className="mt-10">
          <div
            ref={scrollRef}
            className="space-y-3 overflow-y-auto rounded-3xl border border-white/40 bg-white/50 p-4 shadow-inner backdrop-blur-md dark:border-white/10 dark:bg-white/5 sm:p-6"
            style={{ minHeight: "260px", maxHeight: "55vh" }}
          >
            {messages.length === 0 && !isThinking && (
              <div className="flex h-full flex-col items-center justify-center gap-3 py-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-400 to-green-600 text-white shadow-lg">
                  <Sprout className="h-8 w-8" />
                </div>
                <p className="max-w-md text-sm text-muted-foreground">{h.empty}</p>
              </div>
            )}

            {messages.map((m, i) => (
              <div key={i} className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}>
                <div
                  className={
                    m.role === "user"
                      ? "max-w-[85%] rounded-2xl rounded-br-md bg-primary px-4 py-3 text-primary-foreground shadow-md"
                      : "max-w-[85%] rounded-2xl rounded-bl-md border border-border bg-background px-4 py-3 text-foreground shadow-sm"
                  }
                >
                  <p className="whitespace-pre-wrap text-sm leading-relaxed sm:text-base">{m.content}</p>
                  {m.role === "assistant" && (
                    <button
                      type="button"
                      onClick={() => speakReply(m.content)}
                      className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
                    >
                      <Volume2 className="h-3.5 w-3.5" /> {t.listen}
                    </button>
                  )}
                </div>
              </div>
            ))}

            {isThinking && (
              <div className="flex justify-start">
                <div className="rounded-2xl rounded-bl-md border border-border bg-background px-4 py-3 text-sm text-muted-foreground shadow-sm">
                  <span className="inline-flex items-center gap-2">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.2s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-primary [animation-delay:-0.1s]" />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-primary" />
                    <span className="ml-1">{t.thinking}</span>
                  </span>
                </div>
              </div>
            )}
          </div>

          {status === "error" && errorMsg && (
            <div className="mt-3 rounded-2xl border border-destructive/30 bg-destructive/10 p-3 text-center text-sm font-semibold text-destructive">
              {errorMsg}
            </div>
          )}
        </section>
      </main>

      <footer className="mt-10 border-t border-border/60 bg-card/40 py-5 text-center text-xs text-muted-foreground sm:text-sm">
        © {new Date().getFullYear()} KrishiMitra · {t.footer}
      </footer>
    </div>
  );
}
