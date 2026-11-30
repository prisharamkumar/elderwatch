import test from "node:test";
import assert from "node:assert/strict";
import { createReply } from "../src/logic.js";

test("handles empty, whitespace and null input safely", () => {
  assert.match(createReply("   "), /whenever you'd like/);
  assert.match(createReply(null), /whenever you'd like/);
});
test("responds supportively to loneliness without diagnosing or claiming an alert", () => {
  const reply = createReply("I feel lonely today");
  assert.match(reply, /call someone you trust/i);
  assert.match(reply, /cannot alert your family automatically/i);
  assert.doesNotMatch(reply, /diagnos|disorder/i);
});
test("recognises urgent self-harm language and gives an honest emergency boundary", () => {
  const reply = createReply("I want to kill myself");
  assert.match(reply, /112/);
  assert.match(reply, /cannot assess an emergency or contact help/i);
});
test("recognises urgent physical danger language", () => {
  assert.match(createReply("I have chest pain"), /112/);
});
test("keeps medication guidance within safe boundaries", () => {
  const reply = createReply("Should I take another tablet?");
  assert.match(reply, /doctor's or pharmacist's instructions/i);
  assert.match(reply, /won't recommend changing/i);
});
test("does not claim a ride or grocery order was placed", () => {
  assert.match(createReply("Please book a cab"), /no cab, grocery order or service request has been sent/i);
});
test("supports Tamil and Hindi distress keywords and replies in the selected language", () => {
  assert.match(createReply("எனக்கு தனிமையாக இருக்கிறது", "தமிழ்"), /நம்பிக்கையான ஒருவரை அழைக்க/);
  assert.match(createReply("मुझे अकेलापन लग रहा है", "हिन्दी"), /भरोसेमंद व्यक्ति/);
});
test("localises urgent-risk guidance in Tamil and Hindi", () => {
  assert.match(createReply("நெஞ்சு வலி", "தமிழ்"), /112/);
  assert.match(createReply("सीने में दर्द", "हिन्दी"), /112/);
});
test("supports family-contact requests without pretending to place a call", () => {
  assert.match(createReply("I want to call my family"), /cannot place a call/i);
});
test("provides a neutral fallback for unrelated requests", () => {
  assert.match(createReply("What is the weather?"), /talk a little more/i);
});

test("prioritises emotional safety when a message contains multiple intents", () => {
  assert.match(createReply("I feel lonely and need a cab"), /call someone you trust/i);
});
test("does not mistake the word this for a greeting", () => {
  assert.match(createReply("This is my reminder"), /talk a little more/i);
});
