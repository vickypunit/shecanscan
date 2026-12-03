export type SmallTalkIntent =
  | "greeting"
  | "howAreYou"
  | "identity"
  | "capabilities"
  | "thanks"
  | "bye"
  | "acknowledgement"
  | "compliment"
  | "yesNo";

type SmallTalkReplies = {
  en: readonly string[];
  hinglish: readonly string[];
};

type SmallTalkDefinition = {
  patterns: readonly string[];
  replies: SmallTalkReplies;
};

export const smallTalkIntents = {
  howAreYou: {
    patterns: [
      "how are you",
      "how r u",
      "how are u",
      "hru",
      "how is it going",
      "hows it going",
      "kya haal hai",
      "kya haal",
      "kaise ho",
      "kaisi ho",
      "kese ho",
      "kaisa hai",
      "kya hal hai",
      "kaise hain aap",
      "aap kaise ho",
      "sab theek",
      "whats up",
      "wassup",
      "kya chal raha hai",
    ],
    replies: {
      en: [
        "I'm doing great, thank you for asking! How can I help you today?",
        "I'm well, thanks! What would you like to know about SheCanScan?",
      ],
      hinglish: [
        "Main bilkul theek hoon, poochne ke liye shukriya! Main aapki kaise madad kar sakti hoon?",
        "Main achchi hoon, shukriya! SheCanScan ke baare mein aap kya jaana chahenge?",
      ],
    },
  },
  identity: {
    patterns: [
      "who are you",
      "what is your name",
      "whats your name",
      "tum kaun ho",
      "aap kaun ho",
      "tumhara naam kya hai",
      "aapka naam kya hai",
      "are you a bot",
      "are you human",
    ],
    replies: {
      en: [
        "I'm Iffy, the SheCanScan virtual assistant. I can share general information about our services, memberships, and appointments.",
        "I'm Iffy, SheCanScan's virtual assistant. Ask me about our screening services, memberships, or booking a slot.",
      ],
      hinglish: [
        "Main Iffy hoon, SheCanScan ki virtual assistant. Main services, memberships aur appointments ki general jaankari de sakti hoon.",
        "Mera naam Iffy hai. SheCanScan ki services, membership ya booking ke baare mein mujhse pooch sakte hain.",
      ],
    },
  },
  capabilities: {
    patterns: [
      "what can you do",
      "how can you help",
      "help",
      "madad",
      "help me",
      "kya kar sakte ho",
      "aap kya kar sakte ho",
    ],
    replies: {
      en: [
        "I can help with information about our screening services, memberships, how it works, and booking a slot. What would you like to know?",
        "I can share general website information about screenings, memberships, and appointments. What can I help you find?",
      ],
      hinglish: [
        "Main screenings, memberships, process aur appointment booking ki general jaankari de sakti hoon. Aap kya jaana chahenge?",
        "Main SheCanScan ki services, membership aur booking ke baare mein madad kar sakti hoon. Aap kya poochna chahenge?",
      ],
    },
  },
  thanks: {
    patterns: ["thanks", "thank you", "thx", "ty", "shukriya", "dhanyawad", "thanku", "thank u"],
    replies: {
      en: [
        "You're welcome! Let me know if you need anything else.",
        "Happy to help! Is there anything else you'd like to know?",
      ],
      hinglish: [
        "Aapka swagat hai! Agar aur koi jaankari chahiye ho toh zaroor poochiye.",
        "Khushi hui madad karke! Kya aapko kisi aur cheez ke baare mein jaanna hai?",
      ],
    },
  },
  bye: {
    patterns: ["bye", "goodbye", "see you", "tata", "alvida", "ok bye", "phir milte hain", "take care"],
    replies: {
      en: [
        "Goodbye! Take care, and feel free to come back anytime.",
        "Take care! I'll be here if you have more questions about SheCanScan.",
      ],
      hinglish: [
        "Phir milte hain! Apna khayal rakhiye, jab chahein wapas pooch sakte hain.",
        "Alvida! SheCanScan ke baare mein kuch poochna ho toh main yahin hoon.",
      ],
    },
  },
  compliment: {
    patterns: ["you are good", "nice bot", "good bot", "bahut accha", "well done"],
    replies: {
      en: [
        "Thank you, that's kind of you! How can I help you further?",
        "Thanks so much! What would you like to know about SheCanScan?",
      ],
      hinglish: [
        "Bahut shukriya! SheCanScan ke baare mein main aapki aur kya madad kar sakti hoon?",
        "Aapka shukriya! Kya aapko kisi aur jaankari ki zaroorat hai?",
      ],
    },
  },
  yesNo: {
    patterns: ["yes", "no", "haan", "nahi", "ha", "na"],
    replies: {
      en: ["Thanks for letting me know. Is there anything else I can help with?"],
      hinglish: ["Theek hai! Kya main kisi aur cheez mein aapki madad kar sakti hoon?"],
    },
  },
  acknowledgement: {
    patterns: ["ok", "okay", "k", "fine", "theek hai", "thik hai", "accha", "acha", "got it", "cool", "nice", "great", "awesome"],
    replies: {
      en: [
        "Great! Is there anything else I can help you with?",
        "Got it! Let me know if you have another question.",
      ],
      hinglish: [
        "Theek hai! Kya main kisi aur cheez mein aapki madad kar sakti hoon?",
        "Achha! SheCanScan ke baare mein kuch aur poochna ho toh bataiye.",
      ],
    },
  },
  greeting: {
    patterns: [
      "hi",
      "hello",
      "helo",
      "hey",
      "heya",
      "hola",
      "namaste",
      "namaskar",
      "good morning",
      "good afternoon",
      "good evening",
      "gm",
      "gn",
      "good night",
      "sup",
      "yo",
    ],
    replies: {
      en: [
        "Hi! I'm Iffy, the SheCanScan assistant. How can I help you today?",
        "Hello! Welcome to SheCanScan. Ask me about our screening services, memberships, or booking a slot.",
        "Hey! I'm Iffy. What would you like to know about SheCanScan?",
      ],
      hinglish: [
        "Namaste! Main Iffy hoon, SheCanScan ki assistant. Main aapki kya madad kar sakti hoon?",
        "Namaskar! SheCanScan ki services, membership ya booking ke baare mein poochiye.",
      ],
    },
  },
} satisfies Record<SmallTalkIntent, SmallTalkDefinition>;

export const greetingOnlyWords = [
  "hi",
  "hello",
  "helo",
  "hey",
  "heya",
  "hola",
  "namaste",
  "namaskar",
  "good",
  "morning",
  "afternoon",
  "evening",
  "night",
  "gm",
  "gn",
  "sup",
  "yo",
  "there",
] as const;

export const medicalAdvicePatterns = [
  "symptom",
  "symptoms",
  "pain",
  "lump",
  "bleeding",
  "test result",
  "my result",
  "diagnosis",
  "diagnose",
  "medical advice",
  "emergency",
  "urgent",
  "what test should",
  "what test do i need",
  "which test should",
  "which screening for me",
  "recommend screening",
  "suggest a test",
  "should i get screened",
  "do i need a test",
  "is it cancer",
  "could it be cancer",
  "do i have cancer",
  "is this normal",
  "what does my result mean",
  "interpret my result",
] as const;

export const medicalSafetyReply =
  "I can share general website information only; I can't assess symptoms, interpret results, or provide a diagnosis. Please contact our team or a qualified healthcare professional. For urgent concerns, contact local emergency services.";

