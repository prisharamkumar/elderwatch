const patterns = {
  urgent: /suicid|kill myself|hurt myself|end my life|want to die|self[- ]?harm|can't stay safe|not safe|chest pain|can't breathe|cannot breathe|severe bleeding|unconscious|stroke|தற்கொலை|உயிரை மாய|வாழ விருப்பமில்லை|மூச்சு விட முடிய|நெஞ்சு வலி|आत्महत्या|मरना चाहता|खुद को नुकसान|सांस नहीं|सीने में दर्द/i,
  distress: /lonely|alone|miss|sad|hopeless|scared|afraid|crying|தனிமை|சோகம்|அழுகை|பயம்|தனியாக|उदास|अकेला|डर|रोना/i,
  medicine: /medicine|tablet|pills?|dosage|dose|மருந்து|மாத்திரை|दवा|गोली/i,
  water: /water|thirst|தண்ணீர்|தாகம்|पानी|प्यास/i,
  help: /help|cab|taxi|grocery|shop|ride|உதவி|கடை|மளிகை|मदद|टैक्सी|किराना/i,
  family: /family|son|daughter|call (my|the) (son|daughter|family|wife|husband)|அம்மா|அப்பா|மகன்|மகள்|குடும்பம்|बेटा|बेटी|परिवार|घर फोन/i,
  greeting: /hello|hi|வணக்கம்|நமஸ்தே|नमस्ते/i
};

export function createReply(input) {
  const value = String(input ?? "").trim();
  if (!value) return "I'm here whenever you'd like to talk.";
  if (patterns.urgent.test(value)) {
    return "I'm really glad you told me. I can't assess an emergency or contact help from this demo. If you may be in immediate danger, call India's emergency number 112 now, or ask someone nearby to stay with you and help make the call. If you can, move away from anything you could use to hurt yourself.";
  }
  if (patterns.distress.test(value)) {
    return "I'm glad you told me. Feeling this way can be heavy. Would it feel okay to call someone you trust? We can stay here and talk too. This demo cannot alert your family automatically.";
  }
  if (patterns.medicine.test(value)) {
    return "I can help you keep track of reminders. Please follow your doctor's or pharmacist's instructions. I won't recommend changing your medicine or dosage. If you're unsure, contact your pharmacist or doctor.";
  }
  if (patterns.water.test(value)) return "A small glass of water may be a kind idea, if that is suitable for you. Take your time.";
  if (patterns.help.test(value)) {
    return "Of course. I can help you prepare a request for your family. This is a demo: no cab, grocery order or service request has been sent.";
  }
  if (patterns.family.test(value)) {
    return "Connecting with someone you trust can help. This demo cannot place a call, but you can use your phone to contact your family member.";
  }
  if (patterns.greeting.test(value)) {
    return "Hello! I'm happy you're here. Would you like to tell me how you're feeling today?";
  }
  return "Thank you for telling me. Would you like to talk a little more, or shall I help with something for today?";
}
