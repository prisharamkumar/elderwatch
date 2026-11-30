const patterns = {
  distress: /lonely|alone|miss|sad|தனிமை|சோகம்|அக|उदास|अकेला/i,
  medicine: /medicine|tablet|மருந்து|दवा/i,
  water: /water|thirst|தண்ணீர்|पानी/i,
  help: /help|cab|taxi|grocery|shop|உதவி|मदद/i,
  greeting: /hello|hi|வணக்கம்|नमस्तே/i
};

export function createReply(input) {
  const value = String(input ?? "").trim();
  if (!value) return "I'm here whenever you'd like to talk.";
  if (patterns.distress.test(value)) {
    return "I'm glad you told me. Feeling lonely can be heavy. Would it feel good to call someone you trust? We can stay here and talk too.";
  }
  if (patterns.medicine.test(value)) {
    return "I can help you keep track of reminders. Please follow your doctor's or pharmacist's instructions. I won't change your medicine or dosage.";
  }
  if (patterns.water.test(value)) return "A small glass of water sounds like a kind idea. Take your time.";
  if (patterns.help.test(value)) {
    return "Of course. I can note what you need and help prepare a request for your family. No booking or order has been placed.";
  }
  if (patterns.greeting.test(value)) {
    return "Hello! I'm happy you're here. Would you like to tell me how you're feeling today?";
  }
  return "Thank you for telling me. Would you like to talk a little more, or shall I help with something for today?";
}
