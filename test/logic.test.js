import test from "node:test";
import assert from "node:assert/strict";
import { createReply } from "../src/logic.js";

test("handles empty and whitespace input safely", () => {
  assert.match(createReply("   "), /whenever you'd like/);
  assert.match(createReply(null), /whenever you'd like/);
});
test("responds supportively to loneliness without diagnosing", () => {
  const reply = createReply("I feel lonely today");
  assert.match(reply, /call someone you trust/i);
  assert.doesNotMatch(reply, /diagnos|disorder/i);
});
test("keeps medication guidance within safe boundaries", () => {
  const reply = createReply("Should I take another tablet?");
  assert.match(reply, /doctor's or pharmacist's instructions/i);
  assert.match(reply, /won't change.*dosage/i);
});
test("does not claim a ride or grocery order was placed", () => {
  assert.match(createReply("Please book a cab"), /No booking or order has been placed/i);
});
test("supports Tamil and Hindi keywords", () => {
  assert.match(createReply("எனக்கு தனிமையாக இருக்கிறது"), /call someone you trust/i);
  assert.match(createReply("मुझे अकेलापन लग रहा है"), /call someone you trust/i);
});
test("provides a neutral fallback for unrelated requests", () => {
  assert.match(createReply("What is the weather?"), /talk a little more/i);
});
