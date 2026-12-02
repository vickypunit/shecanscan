import {
  greetingOnlyWords,
  medicalAdvicePatterns,
  smallTalkIntents,
  type SmallTalkIntent,
} from "@/data/smalltalk";

export type SmallTalkMatch = {
  intent: SmallTalkIntent;
  reply: string;
};

const hinglishWords = new Set([
  "aap",
  "accha",
  "acha",
  "bahut",
  "dhanyawad",
  "haan",
  "ha",
  "hai",
  "hain",
  "kaise",
  "kaisi",
  "kaisa",
  "kese",
  "kya",
  "madad",
  "milte",
  "na",
  "nahi",
  "namaskar",
  "namaste",
  "phir",
  "sab",
  "shukriya",
  "theek",
  "thik",
  "tum",
  "tumhara",
  "aapka",
]);

export function normalizeSmallTalk(value: string) {
  return value
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/['’]/g, "")
    .replace(/[^\p{L}\p{N}\s]/gu, " ")
    .replace(/(\p{L}*?)(\p{L})\2+(?=\s|$)/gu, "$1$2")
    .replace(/\s+/g, " ")
    .trim();
}

function containsPhrase(message: string, phrase: string) {
  return ` ${message} `.includes(` ${normalizeSmallTalk(phrase)} `);
}

function isGreetingOnly(message: string) {
  const words = message.split(" ");
  const allowedWords = new Set<string>(greetingOnlyWords);
  return words.length <= 6 && words.every((word) => allowedWords.has(word));
}

function isHinglish(message: string) {
  return message.split(" ").some((word) => hinglishWords.has(word));
}

function chooseReply(intent: SmallTalkIntent, hinglish: boolean) {
  const replies = smallTalkIntents[intent].replies[hinglish ? "hinglish" : "en"];
  return replies[Math.floor(Math.random() * replies.length)];
}

export function matchSmallTalk(message: string): SmallTalkMatch | undefined {
  const normalized = normalizeSmallTalk(message);
  if (!normalized) return undefined;

  const orderedIntents: SmallTalkIntent[] = [
    "howAreYou",
    "identity",
    "capabilities",
    "thanks",
    "bye",
    "compliment",
    "yesNo",
    "acknowledgement",
  ];

  for (const intent of orderedIntents) {
    if (smallTalkIntents[intent].patterns.some((pattern) => containsPhrase(normalized, pattern))) {
      return { intent, reply: chooseReply(intent, isHinglish(normalized)) };
    }
  }

  const greetingIntent = smallTalkIntents.greeting;
  const isGreeting = isGreetingOnly(normalized)
    || greetingIntent.patterns.some((pattern) => containsPhrase(normalized, pattern) && normalized === normalizeSmallTalk(pattern));

  if (isGreeting) {
    return {
      intent: "greeting",
      reply: chooseReply("greeting", isHinglish(normalized)),
    };
  }

  return undefined;
}

export function isMedicalAdviceRequest(message: string) {
  const normalized = normalizeSmallTalk(message);
  return medicalAdvicePatterns.some((pattern) => containsPhrase(normalized, pattern));
}
