const patterns = {
  urgent: /suicid|kill myself|hurt myself|end my life|want to die|self[- ]?harm|can't stay safe|not safe|chest pain|can't breathe|cannot breathe|severe bleeding|unconscious|stroke|தற்கொலை|உயிரை மாய|வாழ விருப்பமில்லை|மூச்சு விட முடிய|நெஞ்சு வலி|आत्महत्या|मरना चाहता|खुद को नुकसान|सांस नहीं|सीने में दर्द/i,
  distress: /lonely|alone|miss|sad|hopeless|scared|afraid|crying|தனிமை|சோகம்|அழுகை|பயம்|தனியாக|उदास|अकेला|डर|रोना/i,
  medicine: /medicine|tablet|pills?|dosage|dose|மருந்து|மாத்திரை|दवा|गोली/i,
  water: /water|thirst|தண்ணீர்|தாகம்|पानी|प्यास/i,
  help: /help|cab|taxi|grocery|shop|ride|உதவி|கடை|மளிகை|मदद|टैक्सी|किराना/i,
  family: /family|son|daughter|call (my|the) (son|daughter|family|wife|husband)|அம்மா|அப்பா|மகன்|மகள்|குடும்பம்|बेटा|बेटी|परिवार|घर फोन/i,
  greeting: /hello|\bhi\b|வணக்கம்|நமஸ்தே|नमस्ते/i
};

const replies = {
  English: {
    empty: "I'm here whenever you'd like to talk.",
    urgent: "I'm really glad you told me. I cannot assess an emergency or contact help from this demo. If you may be in immediate danger, call India's emergency number 112 now, or ask someone nearby to stay with you and help make the call. If you can, move away from anything you could use to hurt yourself.",
    distress: "I'm glad you told me. Feeling this way can be heavy. Would it feel okay to call someone you trust? We can stay here and talk too. This demo cannot alert your family automatically.",
    medicine: "I can help you keep track of reminders. Please follow your doctor's or pharmacist's instructions. I won't recommend changing your medicine or dosage. If you're unsure, contact your pharmacist or doctor.",
    water: "A small glass of water may be a kind idea, if that is suitable for you. Take your time.",
    help: "Of course. I can help you prepare a request for your family. This is a demo: no cab, grocery order or service request has been sent.",
    family: "Connecting with someone you trust can help. This demo cannot place a call, but you can use your phone to contact your family member.",
    greeting: "Hello! I'm happy you're here. Would you like to tell me how you're feeling today?",
    fallback: "Thank you for telling me. Would you like to talk a little more, or shall I help with something for today?"
  },
  தமிழ்: {
    empty: "நீங்கள் பேச விரும்பும் போது நான் இங்கே இருக்கிறேன்.",
    urgent: "நீங்கள் இதைச் சொன்னதற்கு நன்றி. இந்த மாதிரி அவசரநிலையை இந்தச் செயலி மதிப்பிடவோ உதவியை அழைக்கவோ முடியாது. உடனடி ஆபத்து இருந்தால் இந்தியாவின் 112 அவசர எண்ணை இப்போது அழைக்கவும் அல்லது அருகிலுள்ள ஒருவரிடம் உங்களுடன் இருக்கவும் அழைக்க உதவவும் கேளுங்கள்.",
    distress: "நீங்கள் இதைப் பகிர்ந்ததற்கு நன்றி. தனிமையாக இருப்பது கடினமாக இருக்கலாம். நம்பிக்கையான ஒருவரை அழைக்க விரும்புகிறீர்களா? நாமும் இங்கே பேசலாம். இந்த டெமோ உங்கள் குடும்பத்தினருக்கு தானாக எச்சரிக்கை அனுப்பாது.",
    medicine: "மருந்து நினைவூட்டல்களைப் பராமரிக்க நான் உதவலாம். உங்கள் மருத்துவர் அல்லது மருந்தாளரின் அறிவுரையைப் பின்பற்றுங்கள். மருந்தையோ அளவையோ மாற்ற நான் பரிந்துரைக்க மாட்டேன். சந்தேகம் இருந்தால் மருத்துவர் அல்லது மருந்தாளரைத் தொடர்புகொள்ளுங்கள்.",
    water: "உங்களுக்கு ஏற்றதாக இருந்தால் சிறிது தண்ணீர் குடிக்கலாம். அவசரமில்லை.",
    help: "நிச்சயமாக. உங்கள் குடும்பத்தினரிடம் உதவி கேட்க ஒரு செய்தியைத் தயாரிக்க உதவலாம். இது ஒரு டெமோ; வாகனமோ மளிகைப் பொருளோ ஆர்டர் செய்யப்படவில்லை.",
    family: "நம்பிக்கையான ஒருவருடன் பேசுவது உதவியாக இருக்கலாம். இந்த டெமோ அழைப்பைச் செய்யாது; உங்கள் தொலைபேசியில் குடும்பத்தினரை அழைக்கலாம்.",
    greeting: "வணக்கம்! இன்று நீங்கள் எப்படி உணர்கிறீர்கள் என்று பகிர விரும்புகிறீர்களா?",
    fallback: "பகிர்ந்ததற்கு நன்றி. இன்னும் கொஞ்சம் பேச விரும்புகிறீர்களா அல்லது இன்றைக்கு ஏதாவது உதவி வேண்டுமா?"
  },
  हिन्दी: {
    empty: "जब भी आपका मन हो, मैं यहाँ सुनने के लिए हूँ।",
    urgent: "मुझे खुशी है कि आपने बताया। यह डेमो आपात स्थिति का आकलन नहीं कर सकता और न ही मदद बुला सकता है। अगर अभी तुरंत खतरा है, तो भारत का आपातकालीन नंबर 112 अभी कॉल करें या पास के किसी व्यक्ति से अपने साथ रहने और कॉल करने में मदद माँगें।",
    distress: "मुझे अच्छा लगा कि आपने अपनी बात बताई। अकेलापन भारी लग सकता है। क्या आप किसी भरोसेमंद व्यक्ति को फोन करना चाहेंगे? हम यहाँ बात भी कर सकते हैं। यह डेमो आपके परिवार को अपने आप कोई अलर्ट नहीं भेज सकता।",
    medicine: "मैं दवाइयों की याद दिलाने में मदद कर सकता हूँ। कृपया डॉक्टर या फार्मासिस्ट की सलाह मानें। मैं दवा या उसकी खुराक बदलने की सलाह नहीं दूँगा। संदेह हो तो डॉक्टर या फार्मासिस्ट से पूछें।",
    water: "अगर आपके लिए ठीक हो, तो थोड़ा पानी पीना अच्छा रहेगा। आराम से।",
    help: "ज़रूर। मैं आपके परिवार को मदद का संदेश तैयार करने में सहायता कर सकता हूँ। यह डेमो है; कोई कैब या किराने का ऑर्डर नहीं भेजा गया है।",
    family: "किसी भरोसेमंद व्यक्ति से बात करना मददगार हो सकता है। यह डेमो कॉल नहीं कर सकता; आप अपने फोन से परिवार को कॉल कर सकते हैं।",
    greeting: "नमस्ते! क्या आप बताना चाहेंगे कि आज आप कैसा महसूस कर रहे हैं?",
    fallback: "बताने के लिए धन्यवाद। क्या आप थोड़ी और बात करना चाहेंगे या आज किसी काम में मदद चाहिए?"
  }
};

// Each specialist is a deterministic, testable rule module in this prototype.
// A production implementation can replace these modules with authenticated tools
// and model-backed agents without changing the voice-facing orchestration contract.
function emotionalSafetyAgent(value, copy) {
  if (patterns.urgent.test(value)) return copy.urgent;
  if (patterns.distress.test(value)) return copy.distress;
  return null;
}

function healthRoutineAgent(value, copy) {
  if (patterns.medicine.test(value)) return copy.medicine;
  if (patterns.water.test(value)) return copy.water;
  return null;
}

function careCoordinationAgent(value, copy) {
  return patterns.help.test(value) ? copy.help : null;
}

function familyConnectionAgent(value, copy) {
  return patterns.family.test(value) ? copy.family : null;
}

function voiceConversationAgent(value, copy) {
  if (patterns.greeting.test(value)) return copy.greeting;
  return copy.fallback;
}

export function createReply(input, language = "English") {
  const value = String(input ?? "").trim();
  const copy = replies[language] || replies.English;
  if (!value) return copy.empty;

  // Safety routing takes priority, followed by routine support and coordination.
  const specialists = [
    emotionalSafetyAgent,
    healthRoutineAgent,
    careCoordinationAgent,
    familyConnectionAgent,
    voiceConversationAgent
  ];
  for (const specialist of specialists) {
    const response = specialist(value, copy);
    if (response) return response;
  }
  return copy.fallback;
}
