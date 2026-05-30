import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { supabase } from "@/integrations/supabase/client";

export const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "kn", label: "ಕನ್ನಡ" },
  { code: "ta", label: "தமிழ்" },
  { code: "te", label: "తెలుగు" },
  { code: "hi", label: "हिंदी" },
] as const;

export type LangCode = (typeof LANGUAGES)[number]["code"];

type Dict = {
  tagline: string;
  heroSubtitle: string;
  greeting: string;
  prompt: string;
  ask: string;
  askHint: string;
  weather: string;
  weatherHint: string;
  crop: string;
  cropHint: string;
  schemes: string;
  schemesHint: string;
  call: string;
  callHint: string;
  footer: string;
  selectLang: string;
  back: string;
  voiceTitle: string;
  voiceIntro: string;
  tapMic: string;
  listening: string;
  processing: string;
  youSaid: string;
  assistant: string;
  noSpeech: string;
  micDenied: string;
  unsupported: string;
  tryAgain: string;
  stop: string;
  replyWeather: string;
  replyCrop: string;
  replyDefault: string;
  weatherTitle: string;
  weatherIntro: string;
  detectingLocation: string;
  fetchingWeather: string;
  locationDenied: string;
  locationUnavailable: string;
  weatherFailed: string;
  retry: string;
  feelsLike: string;
  humidity: string;
  wind: string;
  advice: string;
  speakAdvice: string;
  adviceRain: string;
  adviceHot: string;
  adviceCold: string;
  adviceCloudy: string;
  adviceClear: string;
  usingSampleData: string;
  schemesTitle: string;
  schemesIntro: string;
  filterAll: string;
  filterSubsidy: string;
  filterLoan: string;
  filterInsurance: string;
  typeSubsidy: string;
  typeLoan: string;
  typeInsurance: string;
  eligibility: string;
  listen: string;
  stopListening: string;
  noSchemesMatch: string;
  callTitle: string;
  callIntro: string;
  callButton: string;
  callDisclaimer: string;
  helplineKisan: string;
  helplinePmKisan: string;
  helplinePmKisanAlt: string;
  faq: string;
  faqHint: string;
  faqTitle: string;
  faqIntro: string;
  faqOpen: string;
  commonQuestions: string;
  suggestedQuestions: string;
  viewAllFaqs: string;
  typeQuestion: string;
  send: string;
  thinking: string;
  aiError: string;
  newChat: string;
  applyNow: string;
};

const TRANSLATIONS: Record<LangCode, Dict> = {
  en: {
    tagline: "Farmer's friend",
    heroSubtitle: "Your Smart Farming Assistant",
    greeting: "Namaste 🙏",
    prompt: "Tap a big button to get help",
    ask: "Ask Question",
    askHint: "Speak your problem",
    weather: "Weather",
    weatherHint: "Today & tomorrow",
    crop: "Crop Help",
    cropHint: "Pests, seeds, soil",
    schemes: "Govt. Schemes",
    schemesHint: "Subsidies & loans",
    call: "Call Support",
    callHint: "Talk to expert",
    footer: "Made for farmers",
    selectLang: "Select language",
    back: "Back",
    voiceTitle: "Ask Question",
    voiceIntro: "Tap the mic and speak your farming question.",
    tapMic: "Tap the mic to start",
    listening: "Listening…",
    processing: "Processing…",
    youSaid: "You said",
    assistant: "KrishiMitra",
    noSpeech: "I didn't hear anything. Please try again.",
    micDenied: "Microphone permission denied. Please enable it in browser settings.",
    unsupported: "Voice is not supported in this browser. Please try Chrome on Android or desktop.",
    tryAgain: "Try again",
    stop: "Stop",
    replyWeather: "Checking weather for your location.",
    replyCrop: "Suggesting the best crop for your area.",
    replyDefault: "I am here to help with farming.",
    weatherTitle: "Weather & Advice",
    weatherIntro: "Get today's weather and farming tips for your area.",
    detectingLocation: "Detecting your location…",
    fetchingWeather: "Fetching weather…",
    locationDenied: "Please enable location to get weather updates.",
    locationUnavailable: "Location unavailable. Please try again.",
    weatherFailed: "Unable to fetch weather. Please try again.",
    retry: "Retry",
    feelsLike: "Feels like",
    humidity: "Humidity",
    wind: "Wind",
    advice: "Farming advice",
    speakAdvice: "Speak advice",
    adviceRain: "Rain expected. Avoid irrigation today.",
    adviceHot: "High temperature. Water crops regularly.",
    adviceCold: "Cold weather. Protect young plants.",
    adviceCloudy: "Weather is moderate. Continue regular farming activities.",
    adviceClear: "Clear skies. Good day for field work.",
    usingSampleData: "Showing sample data — connect a weather API key to see live data.",
    schemesTitle: "Government Schemes",
    schemesIntro: "Important schemes for farmers — explained simply.",
    filterAll: "All",
    filterSubsidy: "Subsidies",
    filterLoan: "Loans",
    filterInsurance: "Insurance",
    typeSubsidy: "Subsidy",
    typeLoan: "Loan",
    typeInsurance: "Insurance",
    eligibility: "Who can apply",
    listen: "Listen",
    stopListening: "Stop",
    noSchemesMatch: "No schemes match this filter.",
    callTitle: "Call Support",
    callIntro: "Official farmer helplines — tap to call.",
    callButton: "Call now",
    callDisclaimer: "This is an official government helpline. Availability may vary by region and time.",
    helplineKisan: "Kisan Call Center (Government of India)",
    helplinePmKisan: "PM-Kisan Helpline",
    helplinePmKisanAlt: "PM-Kisan Helpline (Toll-free)",
    faq: "Common Questions",
    faqHint: "Quick farming answers",
    faqTitle: "Common Questions",
    faqIntro: "Quick answers to questions farmers ask most.",
    faqOpen: "Open",
    commonQuestions: "Common Questions",
    suggestedQuestions: "Try one of these",
    viewAllFaqs: "View all questions",
    typeQuestion: "Type your farming question…",
    send: "Send",
    thinking: "Thinking…",
    aiError: "Unable to get answer. Please try again.",
    newChat: "New chat",
    applyNow: "Apply Now",
  },
  kn: {
    tagline: "ರೈತರ ಸ್ನೇಹಿತ",
    heroSubtitle: "ನಿಮ್ಮ ಸ್ಮಾರ್ಟ್ ಕೃಷಿ ಸಹಾಯಕ",
    greeting: "ನಮಸ್ಕಾರ 🙏",
    prompt: "ಸಹಾಯಕ್ಕಾಗಿ ದೊಡ್ಡ ಬಟನ್ ಒತ್ತಿರಿ",
    ask: "ಪ್ರಶ್ನೆ ಕೇಳಿ",
    askHint: "ನಿಮ್ಮ ಸಮಸ್ಯೆ ಹೇಳಿ",
    weather: "ಹವಾಮಾನ",
    weatherHint: "ಇಂದು ಮತ್ತು ನಾಳೆ",
    crop: "ಬೆಳೆ ಸಹಾಯ",
    cropHint: "ಕೀಟ, ಬೀಜ, ಮಣ್ಣು",
    schemes: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
    schemesHint: "ಸಬ್ಸಿಡಿ ಮತ್ತು ಸಾಲ",
    call: "ಸಹಾಯವಾಣಿ",
    callHint: "ತಜ್ಞರೊಂದಿಗೆ ಮಾತನಾಡಿ",
    footer: "ರೈತರಿಗಾಗಿ ನಿರ್ಮಿಸಲಾಗಿದೆ",
    selectLang: "ಭಾಷೆ ಆಯ್ಕೆಮಾಡಿ",
    back: "ಹಿಂದೆ",
    voiceTitle: "ಪ್ರಶ್ನೆ ಕೇಳಿ",
    voiceIntro: "ಮೈಕ್ ಒತ್ತಿ ನಿಮ್ಮ ಕೃಷಿ ಪ್ರಶ್ನೆ ಕೇಳಿ.",
    tapMic: "ಪ್ರಾರಂಭಿಸಲು ಮೈಕ್ ಒತ್ತಿರಿ",
    listening: "ಆಲಿಸುತ್ತಿದೆ…",
    processing: "ಪ್ರಕ್ರಿಯೆಗೊಳಿಸುತ್ತಿದೆ…",
    youSaid: "ನೀವು ಹೇಳಿದ್ದು",
    assistant: "ಕೃಷಿಮಿತ್ರ",
    noSpeech: "ಏನೂ ಕೇಳಲಿಲ್ಲ. ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    micDenied: "ಮೈಕ್ ಅನುಮತಿ ನಿರಾಕರಿಸಲಾಗಿದೆ. ಬ್ರೌಸರ್ ಸೆಟ್ಟಿಂಗ್ಸ್‌ನಲ್ಲಿ ಸಕ್ರಿಯಗೊಳಿಸಿ.",
    unsupported: "ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಧ್ವನಿ ಬೆಂಬಲಿಸುವುದಿಲ್ಲ. Chrome ಬಳಸಿ.",
    tryAgain: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    stop: "ನಿಲ್ಲಿಸಿ",
    replyWeather: "ನಿಮ್ಮ ಪ್ರದೇಶದ ಹವಾಮಾನ ಪರಿಶೀಲಿಸಲಾಗುತ್ತಿದೆ.",
    replyCrop: "ನಿಮ್ಮ ಪ್ರದೇಶಕ್ಕೆ ಉತ್ತಮ ಬೆಳೆಯನ್ನು ಸೂಚಿಸಲಾಗುತ್ತಿದೆ.",
    replyDefault: "ನಾನು ಕೃಷಿಯಲ್ಲಿ ಸಹಾಯ ಮಾಡಲು ಇಲ್ಲಿದ್ದೇನೆ.",
    weatherTitle: "ಹವಾಮಾನ ಮತ್ತು ಸಲಹೆ",
    weatherIntro: "ನಿಮ್ಮ ಪ್ರದೇಶದ ಇಂದಿನ ಹವಾಮಾನ ಮತ್ತು ಕೃಷಿ ಸಲಹೆ ಪಡೆಯಿರಿ.",
    detectingLocation: "ನಿಮ್ಮ ಸ್ಥಳ ಪತ್ತೆಮಾಡಲಾಗುತ್ತಿದೆ…",
    fetchingWeather: "ಹವಾಮಾನ ಪಡೆಯಲಾಗುತ್ತಿದೆ…",
    locationDenied: "ಹವಾಮಾನ ಮಾಹಿತಿ ಪಡೆಯಲು ದಯವಿಟ್ಟು ಸ್ಥಳವನ್ನು ಸಕ್ರಿಯಗೊಳಿಸಿ.",
    locationUnavailable: "ಸ್ಥಳ ಲಭ್ಯವಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    weatherFailed: "ಹವಾಮಾನ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    retry: "ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ",
    feelsLike: "ಅನುಭವ",
    humidity: "ಆರ್ದ್ರತೆ",
    wind: "ಗಾಳಿ",
    advice: "ಕೃಷಿ ಸಲಹೆ",
    speakAdvice: "ಸಲಹೆ ಕೇಳಿ",
    adviceRain: "ಮಳೆ ನಿರೀಕ್ಷಿಸಲಾಗಿದೆ. ಇಂದು ನೀರಾವರಿ ಬೇಡ.",
    adviceHot: "ಹೆಚ್ಚಿನ ತಾಪಮಾನ. ಬೆಳೆಗಳಿಗೆ ನಿಯಮಿತವಾಗಿ ನೀರು ಹಾಕಿ.",
    adviceCold: "ತಂಪಾದ ಹವಾಮಾನ. ಎಳೆಯ ಸಸ್ಯಗಳನ್ನು ರಕ್ಷಿಸಿ.",
    adviceCloudy: "ಹವಾಮಾನ ಮಧ್ಯಮ. ಸಾಮಾನ್ಯ ಕೃಷಿ ಚಟುವಟಿಕೆ ಮುಂದುವರಿಸಿ.",
    adviceClear: "ಸ್ವಚ್ಛ ಆಕಾಶ. ಹೊಲದ ಕೆಲಸಕ್ಕೆ ಒಳ್ಳೆಯ ದಿನ.",
    usingSampleData: "ಮಾದರಿ ಡೇಟಾ ತೋರಿಸಲಾಗುತ್ತಿದೆ — ನೈಜ ಡೇಟಾಗಾಗಿ API ಕೀ ಸಂಪರ್ಕಿಸಿ.",
    schemesTitle: "ಸರ್ಕಾರಿ ಯೋಜನೆಗಳು",
    schemesIntro: "ರೈತರಿಗಾಗಿ ಪ್ರಮುಖ ಯೋಜನೆಗಳು — ಸರಳವಾಗಿ ವಿವರಿಸಲಾಗಿದೆ.",
    filterAll: "ಎಲ್ಲ",
    filterSubsidy: "ಸಬ್ಸಿಡಿಗಳು",
    filterLoan: "ಸಾಲಗಳು",
    filterInsurance: "ವಿಮೆ",
    typeSubsidy: "ಸಬ್ಸಿಡಿ",
    typeLoan: "ಸಾಲ",
    typeInsurance: "ವಿಮೆ",
    eligibility: "ಯಾರು ಅರ್ಜಿ ಸಲ್ಲಿಸಬಹುದು",
    listen: "ಕೇಳಿ",
    stopListening: "ನಿಲ್ಲಿಸಿ",
    noSchemesMatch: "ಈ ಫಿಲ್ಟರ್‌ಗೆ ಯಾವುದೇ ಯೋಜನೆ ಇಲ್ಲ.",
    callTitle: "ಸಹಾಯವಾಣಿ",
    callIntro: "ಅಧಿಕೃತ ರೈತ ಸಹಾಯವಾಣಿಗಳು — ಕರೆ ಮಾಡಲು ಒತ್ತಿರಿ.",
    callButton: "ಈಗ ಕರೆ ಮಾಡಿ",
    callDisclaimer: "ಇದು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಸಹಾಯವಾಣಿ. ಲಭ್ಯತೆ ಪ್ರದೇಶ ಮತ್ತು ಸಮಯಕ್ಕೆ ಅನುಗುಣವಾಗಿ ಬದಲಾಗಬಹುದು.",
    helplineKisan: "ಕಿಸಾನ್ ಕಾಲ್ ಸೆಂಟರ್ (ಭಾರತ ಸರ್ಕಾರ)",
    helplinePmKisan: "ಪಿಎಂ-ಕಿಸಾನ್ ಸಹಾಯವಾಣಿ",
    helplinePmKisanAlt: "ಪಿಎಂ-ಕಿಸಾನ್ ಸಹಾಯವಾಣಿ (ಟೋಲ್‌ಫ್ರೀ)",
    faq: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
    faqHint: "ತ್ವರಿತ ಉತ್ತರಗಳು",
    faqTitle: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
    faqIntro: "ರೈತರು ಹೆಚ್ಚಾಗಿ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳಿಗೆ ತ್ವರಿತ ಉತ್ತರ.",
    faqOpen: "ತೆರೆಯಿರಿ",
    commonQuestions: "ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳು",
    suggestedQuestions: "ಇವುಗಳಲ್ಲಿ ಒಂದನ್ನು ಪ್ರಯತ್ನಿಸಿ",
    viewAllFaqs: "ಎಲ್ಲ ಪ್ರಶ್ನೆಗಳನ್ನು ನೋಡಿ",
    typeQuestion: "ನಿಮ್ಮ ಕೃಷಿ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ…",
    send: "ಕಳುಹಿಸಿ",
    thinking: "ಯೋಚಿಸುತ್ತಿದೆ…",
    aiError: "ಉತ್ತರ ಪಡೆಯಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.",
    newChat: "ಹೊಸ ಚಾಟ್",
    applyNow: "ಈಗ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ",
  },
  ta: {
    tagline: "விவசாயியின் நண்பன்",
    heroSubtitle: "உங்கள் ஸ்மார்ட் விவசாய உதவியாளர்",
    greeting: "வணக்கம் 🙏",
    prompt: "உதவிக்கு பெரிய பொத்தானை அழுத்தவும்",
    ask: "கேள்வி கேள்",
    askHint: "உங்கள் பிரச்சினையை சொல்லுங்கள்",
    weather: "வானிலை",
    weatherHint: "இன்று & நாளை",
    crop: "பயிர் உதவி",
    cropHint: "பூச்சி, விதை, மண்",
    schemes: "அரசு திட்டங்கள்",
    schemesHint: "மானியம் & கடன்",
    call: "ஆதரவு அழைப்பு",
    callHint: "நிபுணரிடம் பேசுங்கள்",
    footer: "விவசாயிகளுக்காக உருவாக்கப்பட்டது",
    selectLang: "மொழியை தேர்ந்தெடுக்கவும்",
    back: "திரும்பு",
    voiceTitle: "கேள்வி கேள்",
    voiceIntro: "மைக்கை அழுத்தி உங்கள் விவசாய கேள்வியை கேளுங்கள்.",
    tapMic: "தொடங்க மைக்கை அழுத்தவும்",
    listening: "கேட்கிறது…",
    processing: "செயலாக்குகிறது…",
    youSaid: "நீங்கள் சொன்னது",
    assistant: "கிருஷிமித்ரா",
    noSpeech: "எதுவும் கேட்கவில்லை. மீண்டும் முயற்சிக்கவும்.",
    micDenied: "மைக் அனுமதி மறுக்கப்பட்டது. உலாவி அமைப்புகளில் இயக்கவும்.",
    unsupported: "இந்த உலாவியில் குரல் ஆதரிக்கப்படவில்லை. Chrome பயன்படுத்தவும்.",
    tryAgain: "மீண்டும் முயற்சிக்கவும்",
    stop: "நிறுத்து",
    replyWeather: "உங்கள் பகுதியின் வானிலை சரிபார்க்கப்படுகிறது.",
    replyCrop: "உங்கள் பகுதிக்கு சிறந்த பயிரை பரிந்துரைக்கிறேன்.",
    replyDefault: "விவசாயத்தில் உதவ நான் இங்கே இருக்கிறேன்.",
    weatherTitle: "வானிலை & ஆலோசனை",
    weatherIntro: "உங்கள் பகுதியின் வானிலை மற்றும் விவசாய ஆலோசனை பெறுங்கள்.",
    detectingLocation: "உங்கள் இடம் கண்டறியப்படுகிறது…",
    fetchingWeather: "வானிலை பெறப்படுகிறது…",
    locationDenied: "வானிலை தகவல் பெற இருப்பிடத்தை இயக்கவும்.",
    locationUnavailable: "இடம் கிடைக்கவில்லை. மீண்டும் முயற்சிக்கவும்.",
    weatherFailed: "வானிலை பெற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    retry: "மீண்டும் முயற்சிக்கவும்",
    feelsLike: "உணர்வு",
    humidity: "ஈரப்பதம்",
    wind: "காற்று",
    advice: "விவசாய ஆலோசனை",
    speakAdvice: "ஆலோசனை கேள்",
    adviceRain: "மழை எதிர்பார்க்கப்படுகிறது. இன்று நீர்ப்பாசனம் வேண்டாம்.",
    adviceHot: "அதிக வெப்பம். பயிர்களுக்கு தவறாமல் தண்ணீர் ஊற்றவும்.",
    adviceCold: "குளிர் வானிலை. இளம் செடிகளை பாதுகாக்கவும்.",
    adviceCloudy: "வானிலை மிதமானது. வழக்கமான விவசாய வேலைகளை தொடரவும்.",
    adviceClear: "தெளிவான வானம். வயல் வேலைக்கு நல்ல நாள்.",
    usingSampleData: "மாதிரி தரவு காட்டப்படுகிறது — நேரடி தரவுக்கு API விசையை இணைக்கவும்.",
    schemesTitle: "அரசு திட்டங்கள்",
    schemesIntro: "விவசாயிகளுக்கான முக்கிய திட்டங்கள் — எளிய விளக்கம்.",
    filterAll: "அனைத்தும்",
    filterSubsidy: "மானியங்கள்",
    filterLoan: "கடன்கள்",
    filterInsurance: "காப்பீடு",
    typeSubsidy: "மானியம்",
    typeLoan: "கடன்",
    typeInsurance: "காப்பீடு",
    eligibility: "யார் விண்ணப்பிக்கலாம்",
    listen: "கேள்",
    stopListening: "நிறுத்து",
    noSchemesMatch: "இந்த வடிகட்டிக்கு திட்டம் இல்லை.",
    callTitle: "ஆதரவு அழைப்பு",
    callIntro: "அதிகாரப்பூர்வ விவசாயி உதவி எண்கள் — அழைக்க தட்டவும்.",
    callButton: "இப்போது அழை",
    callDisclaimer: "இது அதிகாரப்பூர்வ அரசு உதவி எண். கிடைக்கும் தன்மை பகுதி மற்றும் நேரத்தைப் பொறுத்து மாறலாம்.",
    helplineKisan: "கிசான் அழைப்பு மையம் (இந்திய அரசு)",
    helplinePmKisan: "பிஎம்-கிசான் உதவி எண்",
    helplinePmKisanAlt: "பிஎம்-கிசான் உதவி எண் (கட்டணமில்லாதது)",
    faq: "பொதுவான கேள்விகள்",
    faqHint: "விரைவான பதில்கள்",
    faqTitle: "பொதுவான கேள்விகள்",
    faqIntro: "விவசாயிகள் அதிகம் கேட்கும் கேள்விகளுக்கு விரைவான பதில்.",
    faqOpen: "திற",
    commonQuestions: "பொதுவான கேள்விகள்",
    suggestedQuestions: "இவற்றில் ஒன்றை முயற்சிக்கவும்",
    viewAllFaqs: "அனைத்து கேள்விகளையும் பார்",
    typeQuestion: "உங்கள் விவசாய கேள்வியை எழுதுங்கள்…",
    send: "அனுப்பு",
    thinking: "சிந்திக்கிறது…",
    aiError: "பதிலைப் பெற முடியவில்லை. மீண்டும் முயற்சிக்கவும்.",
    newChat: "புதிய அரட்டை",
    applyNow: "இப்போது விண்ணப்பிக்கவும்",
  },
  te: {
    tagline: "రైతుల స్నేహితుడు",
    heroSubtitle: "మీ స్మార్ట్ వ్యవసాయ సహాయకుడు",
    greeting: "నమస్తే 🙏",
    prompt: "సహాయం కోసం పెద్ద బటన్ నొక్కండి",
    ask: "ప్రశ్న అడగండి",
    askHint: "మీ సమస్య చెప్పండి",
    weather: "వాతావరణం",
    weatherHint: "నేడు & రేపు",
    crop: "పంట సహాయం",
    cropHint: "కీటకాలు, విత్తనాలు, నేల",
    schemes: "ప్రభుత్వ పథకాలు",
    schemesHint: "సబ్సిడీలు & రుణాలు",
    call: "సహాయ కాల్",
    callHint: "నిపుణుడితో మాట్లాడండి",
    footer: "రైతుల కోసం రూపొందించబడింది",
    selectLang: "భాషను ఎంచుకోండి",
    back: "వెనుకకు",
    voiceTitle: "ప్రశ్న అడగండి",
    voiceIntro: "మైక్ నొక్కి మీ వ్యవసాయ ప్రశ్న చెప్పండి.",
    tapMic: "ప్రారంభించడానికి మైక్ నొక్కండి",
    listening: "వింటోంది…",
    processing: "ప్రాసెస్ చేస్తోంది…",
    youSaid: "మీరు చెప్పింది",
    assistant: "కృషిమిత్ర",
    noSpeech: "ఏమీ వినిపించలేదు. దయచేసి మళ్ళీ ప్రయత్నించండి.",
    micDenied: "మైక్ అనుమతి తిరస్కరించబడింది. బ్రౌజర్ సెట్టింగ్‌లలో ఎనేబుల్ చేయండి.",
    unsupported: "ఈ బ్రౌజర్‌లో వాయిస్ మద్దతు లేదు. Chrome ఉపయోగించండి.",
    tryAgain: "మళ్ళీ ప్రయత్నించండి",
    stop: "ఆపండి",
    replyWeather: "మీ ప్రాంతం యొక్క వాతావరణాన్ని తనిఖీ చేస్తోంది.",
    replyCrop: "మీ ప్రాంతానికి ఉత్తమ పంటను సూచిస్తోంది.",
    replyDefault: "నేను వ్యవసాయంలో సహాయం చేయడానికి ఇక్కడ ఉన్నాను.",
    weatherTitle: "వాతావరణం & సలహా",
    weatherIntro: "మీ ప్రాంతం యొక్క నేటి వాతావరణం మరియు వ్యవసాయ చిట్కాలు పొందండి.",
    detectingLocation: "మీ స్థానాన్ని గుర్తిస్తోంది…",
    fetchingWeather: "వాతావరణం పొందుతోంది…",
    locationDenied: "వాతావరణ నవీకరణల కోసం స్థానాన్ని ప్రారంభించండి.",
    locationUnavailable: "స్థానం అందుబాటులో లేదు. మళ్ళీ ప్రయత్నించండి.",
    weatherFailed: "వాతావరణం పొందలేకపోయింది. మళ్ళీ ప్రయత్నించండి.",
    retry: "మళ్ళీ ప్రయత్నించండి",
    feelsLike: "అనుభవం",
    humidity: "తేమ",
    wind: "గాలి",
    advice: "వ్యవసాయ సలహా",
    speakAdvice: "సలహా వినండి",
    adviceRain: "వర్షం అంచనా. ఈరోజు నీటిపారుదల వద్దు.",
    adviceHot: "అధిక ఉష్ణోగ్రత. పంటలకు క్రమం తప్పకుండా నీరు పోయండి.",
    adviceCold: "చల్లని వాతావరణం. చిన్న మొక్కలను కాపాడండి.",
    adviceCloudy: "వాతావరణం మధ్యస్తం. సాధారణ వ్యవసాయ కార్యకలాపాలు కొనసాగించండి.",
    adviceClear: "స్వచ్ఛమైన ఆకాశం. పొలం పని కోసం మంచి రోజు.",
    usingSampleData: "నమూనా డేటా చూపబడుతోంది — లైవ్ డేటా కోసం API కీని కనెక్ట్ చేయండి.",
    schemesTitle: "ప్రభుత్వ పథకాలు",
    schemesIntro: "రైతుల కోసం ముఖ్యమైన పథకాలు — సరళంగా వివరించబడింది.",
    filterAll: "అన్నీ",
    filterSubsidy: "సబ్సిడీలు",
    filterLoan: "రుణాలు",
    filterInsurance: "బీమా",
    typeSubsidy: "సబ్సిడీ",
    typeLoan: "రుణం",
    typeInsurance: "బీమా",
    eligibility: "ఎవరు దరఖాస్తు చేయవచ్చు",
    listen: "వినండి",
    stopListening: "ఆపండి",
    noSchemesMatch: "ఈ ఫిల్టర్‌కు పథకాలు లేవు.",
    callTitle: "సహాయ కాల్",
    callIntro: "అధికారిక రైతు సహాయ నంబర్లు — కాల్ చేయడానికి నొక్కండి.",
    callButton: "ఇప్పుడు కాల్ చేయండి",
    callDisclaimer: "ఇది అధికారిక ప్రభుత్వ సహాయవాణి. అందుబాటు ప్రాంతం మరియు సమయాన్ని బట్టి మారవచ్చు.",
    helplineKisan: "కిసాన్ కాల్ సెంటర్ (భారత ప్రభుత్వం)",
    helplinePmKisan: "పీఎం-కిసాన్ హెల్ప్‌లైన్",
    helplinePmKisanAlt: "పీఎం-కిసాన్ హెల్ప్‌లైన్ (టోల్‌ఫ్రీ)",
    faq: "సాధారణ ప్రశ్నలు",
    faqHint: "త్వరిత సమాధానాలు",
    faqTitle: "సాధారణ ప్రశ్నలు",
    faqIntro: "రైతులు ఎక్కువగా అడిగే ప్రశ్నలకు త్వరిత సమాధానాలు.",
    faqOpen: "తెరవండి",
    commonQuestions: "సాధారణ ప్రశ్నలు",
    suggestedQuestions: "వీటిలో ఒకటి ప్రయత్నించండి",
    viewAllFaqs: "అన్ని ప్రశ్నలను చూడండి",
    typeQuestion: "మీ వ్యవసాయ ప్రశ్నను టైప్ చేయండి…",
    send: "పంపండి",
    thinking: "ఆలోచిస్తోంది…",
    aiError: "సమాధానం పొందడం సాధ్యం కాలేదు. మళ్లీ ప్రయత్నించండి.",
    newChat: "కొత్త చాట్",
    applyNow: "ఇప్పుడే దరఖాస్తు చేయండి",
  },
  hi: {
    tagline: "किसान का दोस्त",
    heroSubtitle: "आपका स्मार्ट खेती सहायक",
    greeting: "नमस्ते 🙏",
    prompt: "मदद के लिए बड़ा बटन दबाएं",
    ask: "प्रश्न पूछें",
    askHint: "अपनी समस्या बोलें",
    weather: "मौसम",
    weatherHint: "आज और कल",
    crop: "फसल सहायता",
    cropHint: "कीट, बीज, मिट्टी",
    schemes: "सरकारी योजनाएं",
    schemesHint: "सब्सिडी और ऋण",
    call: "सहायता कॉल",
    callHint: "विशेषज्ञ से बात करें",
    footer: "किसानों के लिए बनाया गया",
    selectLang: "भाषा चुनें",
    back: "वापस",
    voiceTitle: "प्रश्न पूछें",
    voiceIntro: "माइक दबाएं और अपना खेती का सवाल बोलें.",
    tapMic: "शुरू करने के लिए माइक दबाएं",
    listening: "सुन रहा है…",
    processing: "प्रोसेस हो रहा है…",
    youSaid: "आपने कहा",
    assistant: "कृषिमित्र",
    noSpeech: "कुछ सुनाई नहीं दिया. कृपया फिर से बोलें.",
    micDenied: "माइक की अनुमति नहीं मिली. ब्राउज़र सेटिंग्स में सक्षम करें.",
    unsupported: "इस ब्राउज़र में वॉइस समर्थित नहीं है. Chrome का उपयोग करें.",
    tryAgain: "फिर से प्रयास करें",
    stop: "रोकें",
    replyWeather: "आपके क्षेत्र का मौसम जाँच रहा हूँ.",
    replyCrop: "आपके क्षेत्र के लिए सबसे अच्छी फसल सुझा रहा हूँ.",
    replyDefault: "मैं खेती में मदद के लिए यहाँ हूँ.",
    weatherTitle: "मौसम और सलाह",
    weatherIntro: "अपने क्षेत्र का आज का मौसम और खेती की सलाह पाएं.",
    detectingLocation: "आपका स्थान पता लगाया जा रहा है…",
    fetchingWeather: "मौसम लाया जा रहा है…",
    locationDenied: "मौसम अपडेट के लिए कृपया स्थान सक्षम करें.",
    locationUnavailable: "स्थान उपलब्ध नहीं है. कृपया पुनः प्रयास करें.",
    weatherFailed: "मौसम लाने में असमर्थ. कृपया पुनः प्रयास करें.",
    retry: "पुनः प्रयास करें",
    feelsLike: "महसूस",
    humidity: "नमी",
    wind: "हवा",
    advice: "खेती की सलाह",
    speakAdvice: "सलाह सुनें",
    adviceRain: "बारिश की संभावना. आज सिंचाई न करें.",
    adviceHot: "उच्च तापमान. फसलों को नियमित पानी दें.",
    adviceCold: "ठंडा मौसम. छोटे पौधों की रक्षा करें.",
    adviceCloudy: "मौसम सामान्य है. नियमित खेती जारी रखें.",
    adviceClear: "साफ आसमान. खेत के काम के लिए अच्छा दिन.",
    usingSampleData: "नमूना डेटा दिखाया जा रहा है — लाइव डेटा के लिए API कुंजी जोड़ें.",
    schemesTitle: "सरकारी योजनाएं",
    schemesIntro: "किसानों के लिए ज़रूरी योजनाएं — आसान भाषा में.",
    filterAll: "सभी",
    filterSubsidy: "सब्सिडी",
    filterLoan: "ऋण",
    filterInsurance: "बीमा",
    typeSubsidy: "सब्सिडी",
    typeLoan: "ऋण",
    typeInsurance: "बीमा",
    eligibility: "कौन आवेदन कर सकता है",
    listen: "सुनें",
    stopListening: "रोकें",
    noSchemesMatch: "इस फ़िल्टर के लिए कोई योजना नहीं.",
    callTitle: "सहायता कॉल",
    callIntro: "आधिकारिक किसान हेल्पलाइन — कॉल करने के लिए दबाएं.",
    callButton: "अभी कॉल करें",
    callDisclaimer: "यह आधिकारिक सरकारी हेल्पलाइन है. उपलब्धता क्षेत्र और समय के अनुसार बदल सकती है.",
    helplineKisan: "किसान कॉल सेंटर (भारत सरकार)",
    helplinePmKisan: "पीएम-किसान हेल्पलाइन",
    helplinePmKisanAlt: "पीएम-किसान हेल्पलाइन (टोल-फ्री)",
    faq: "सामान्य प्रश्न",
    faqHint: "तुरंत जवाब पाएं",
    faqTitle: "सामान्य प्रश्न",
    faqIntro: "किसानों के सबसे आम सवालों के आसान जवाब.",
    faqOpen: "खोलें",
    commonQuestions: "सामान्य प्रश्न",
    suggestedQuestions: "इनमें से एक आज़माएं",
    viewAllFaqs: "सभी प्रश्न देखें",
    typeQuestion: "अपना खेती का सवाल लिखें…",
    send: "भेजें",
    thinking: "सोच रहा हूँ…",
    aiError: "उत्तर नहीं मिल सका. कृपया पुनः प्रयास करें.",
    newChat: "नई चैट",
    applyNow: "अभी आवेदन करें",
  },
};

const STORAGE_KEY = "krishimitra:lang";

interface LanguageContextValue {
  lang: LangCode;
  setLang: (l: LangCode) => void;
  t: Dict;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

function isLangCode(value: string | null): value is LangCode {
  return !!value && LANGUAGES.some((l) => l.code === value);
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<LangCode>("en");

  // Load from localStorage on mount, then override with user's saved profile lang if logged in
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (isLangCode(stored)) setLangState(stored);
    } catch {
      // ignore
    }

    const syncFromProfile = async (userId: string) => {
      const { data } = await supabase
        .from("profiles")
        .select("preferred_lang")
        .eq("id", userId)
        .maybeSingle();
      const pl = data?.preferred_lang;
      if (isLangCode(pl ?? null)) {
        setLangState(pl as LangCode);
        try { localStorage.setItem(STORAGE_KEY, pl as string); } catch { /* ignore */ }
      }
    };

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) void syncFromProfile(session.user.id);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_e, session) => {
      if (session?.user) setTimeout(() => void syncFromProfile(session.user.id), 0);
    });
    return () => subscription.unsubscribe();
  }, []);

  const setLang = (l: LangCode) => {
    setLangState(l);
    try {
      localStorage.setItem(STORAGE_KEY, l);
    } catch {
      // ignore
    }
    // Persist to profile if logged in (fire-and-forget)
    void supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        void supabase
          .from("profiles")
          .update({ preferred_lang: l })
          .eq("id", session.user.id);
      }
    });
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: TRANSLATIONS[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
}
