import Groq from "groq-sdk";
import dotenv from "dotenv";

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

const ALLOWED_SERVICES = [
  "Refrigerator Repair",
  "Washing Machine Repair",
  "AC Repair",
  "TV Repair",
  "Microwave Repair",
  "Water Purifier Repair",
  "Electrician",
  "Other Electronics Repair",
];

const MAX_HISTORY = 10;

// ------------------------------------
// TEXT CLEANING
// ------------------------------------

const cleanText = (value, maxLength = 500) => {
  if (typeof value !== "string") return "";

  return value.trim().slice(0, maxLength);
};

const cleanArray = (value, maxItems = 4, maxLength = 250) => {
  if (!Array.isArray(value)) return [];

  return value
    .filter((item) => typeof item === "string" && item.trim().length > 0)
    .slice(0, maxItems)
    .map((item) => cleanText(item, maxLength));
};

// ------------------------------------
// TEXT NORMALIZATION
// ------------------------------------

const normalizeText = (text = "") => {
  return String(text)
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
};

// ------------------------------------
// CATEGORY DETECTION
// ------------------------------------

const detectCategory = (text = "") => {
  const value = normalizeText(text);

  const has = (pattern) => pattern.test(value);

  if (has(/\b(fridge|refrigerator|freezer|deep freezer)\b/)) {
    return "Refrigerator Repair";
  }

  if (has(/\b(washing machine|washer|laundry machine)\b/)) {
    return "Washing Machine Repair";
  }

  if (has(/\b(air conditioner|air conditioning|ac|split ac|window ac)\b/)) {
    return "AC Repair";
  }

  if (has(/\b(television|smart tv|led tv|lcd tv|tv)\b/)) {
    return "TV Repair";
  }

  if (has(/\b(microwave|microwave oven)\b/)) {
    return "Microwave Repair";
  }

  if (has(/\b(water purifier|water filter|ro machine|ro purifier)\b/)) {
    return "Water Purifier Repair";
  }

  if (
    has(
      /\b(electrical wiring|switchboard|electric switch|electrical socket|power socket|electrician)\b/,
    )
  ) {
    return "Electrician";
  }

  return null;
};

// ------------------------------------
// CONVERSATION MEMORY
// ------------------------------------

const getPreviousCategory = (history = []) => {
  if (!Array.isArray(history)) return null;

  const messages = [...history].reverse();

  // User messages ko priority
  for (const item of messages) {
    if (item?.role !== "user") continue;

    const detected = detectCategory(item.text || "");

    if (detected) return detected;
  }

  // Previous AI responses
  for (const item of messages) {
    if (!item || typeof item !== "object") continue;

    const category = item.category || item.data?.category;

    if (ALLOWED_SERVICES.includes(category)) {
      return category;
    }

    const detected = detectCategory(
      `${item.data?.summary || ""} ${
        item.data?.problemTitle || ""
      } ${item.data?.appliance?.name || ""}`,
    );

    if (detected) return detected;
  }

  return null;
};

// ------------------------------------
// INTENT DETECTION
// ------------------------------------

const detectIntent = (problem = "") => {
  const text = normalizeText(problem);

  // Greeting and casual conversation
  if (
    /^(hi|hii|hiii|hello|hey|heyy|good morning|good afternoon|good evening|how are you|how r u|whats up|what s up|thanks|thank you|thankyou)$/.test(
      text,
    )
  ) {
    return "greeting";
  }

  // Mechanic request
  if (
    /\b(mechanic|technician|repair person|repairman|service person|service technician|repair professional|nearby mechanic|near me mechanic)\b/.test(
      text,
    ) ||
    /\b(find|get|book|hire|need|want|suggest|show|search)\b.*\b(repair|mechanic|technician|service)\b/.test(
      text,
    ) ||
    /\b(find|get|book|hire|need|want|suggest|show|search)\b.*\b(nearby|near me)\b/.test(
      text,
    )
  ) {
    return "find_mechanic";
  }

  if (
    /\b(price|cost|charges|estimate|how much|expensive|budget)\b/.test(text)
  ) {
    return "price_query";
  }

  if (/\b(tips|maintenance|maintain|prevent|cleaning|care)\b/.test(text)) {
    return "maintenance";
  }

  if (
    /\b(what happened|why|reason|cause|problem|issue|not working|stopped|broken|noise|leaking|cooling|heating)\b/.test(
      text,
    )
  ) {
    return "diagnosis";
  }

  if (
    /\b(what should i do|now what|next step|how to fix|solution|help me)\b/.test(
      text,
    )
  ) {
    return "troubleshooting";
  }

  return "general";
};

// ------------------------------------
// CONTEXT FOLLOW-UP DETECTION
// ------------------------------------

const isContextualFollowUp = (problem = "") => {
  const text = normalizeText(problem);

  return (
    /\b(it|its|this|that|same|again|still|also|there|then|now|what next|next step)\b/.test(
      text,
    ) ||
    /\b(tell me more|explain more|what about it|how to fix it|find one|show me|nearby one)\b/.test(
      text,
    )
  );
};

// ------------------------------------
// RESPONSE VALIDATION
// ------------------------------------

const validateAIResponse = (result = {}) => {
  const isRelevant = result.isRelevant === true;

  const category =
    isRelevant && ALLOWED_SERVICES.includes(result.category)
      ? result.category
      : null;

  const allowedIntents = [
    "greeting",
    "diagnosis",
    "troubleshooting",
    "find_mechanic",
    "price_query",
    "maintenance",
    "general",
  ];

  const allowedSeverity = ["low", "medium", "high", "critical", "unknown"];

  const allowedConfidence = ["low", "medium", "high"];

  return {
    isRelevant,

    intent: allowedIntents.includes(result.intent) ? result.intent : "general",

    problemTitle: cleanText(result.problemTitle, 100) || "FixNear Assistant",

    category,

    appliance: {
      name: cleanText(result.appliance?.name, 80),
      brand: cleanText(result.appliance?.brand, 80),
      model: cleanText(result.appliance?.model, 80),
    },

    problem: {
      symptoms: cleanArray(result.problem?.symptoms, 6, 150),

      severity: allowedSeverity.includes(result.problem?.severity)
        ? result.problem.severity
        : "unknown",

      confidence: allowedConfidence.includes(result.problem?.confidence)
        ? result.problem.confidence
        : "low",
    },

    summary: cleanText(result.summary, 500),

    possibleCauses: isRelevant ? cleanArray(result.possibleCauses, 4, 250) : [],

    advice: isRelevant ? cleanArray(result.advice, 4, 250) : [],

    warning: cleanText(result.warning, 300),

    needMechanic:
      isRelevant && category !== null && result.needMechanic === true,

    requiresProfessional: isRelevant && result.requiresProfessional === true,

    clarification: cleanText(result.clarification, 250),

    followUpQuestions: cleanArray(result.followUpQuestions, 3, 150),

    suggestedQuestions: cleanArray(result.suggestedQuestions, 4, 100),
  };
};

// ------------------------------------
// MECHANIC RESPONSE
// ------------------------------------

const createMechanicResponse = (category) => {
  const applianceName = category.replace(" Repair", "");

  return {
    isRelevant: true,
    intent: "find_mechanic",

    problemTitle: `${category} Mechanic`,

    category,

    appliance: {
      name: applianceName,
      brand: "",
      model: "",
    },

    problem: {
      symptoms: [],
      severity: "unknown",
      confidence: "high",
    },

    summary: `Sure! I'll help you find an available ${applianceName} mechanic near your location.`,

    possibleCauses: [],
    advice: [],
    warning: "",

    needMechanic: true,
    requiresProfessional: true,

    clarification: "",

    followUpQuestions: [],

    suggestedQuestions: [
      "Show nearest mechanics",
      "Compare mechanic ratings",
      "View mechanic details",
    ],
  };
};

// ------------------------------------
// MAIN AI SERVICE
// ------------------------------------

export const analyzeRepairProblem = async (problem, history = []) => {
  try {
    if (!problem || typeof problem !== "string" || !problem.trim()) {
      throw new Error("Please describe your message");
    }

    if (problem.trim().length > 1000) {
      throw new Error("Message must be under 1000 characters");
    }

    const safeHistory = Array.isArray(history)
      ? history.slice(-MAX_HISTORY)
      : [];

    const currentCategory = detectCategory(problem);

    const previousCategory = getPreviousCategory(safeHistory);

    const intent = detectIntent(problem);

    const contextualFollowUp = isContextualFollowUp(problem);

    // Casual messages should not inherit an old appliance category
    const knownCategory =
      currentCategory ||
      (intent !== "greeting" && contextualFollowUp ? previousCategory : null);

    console.log("Current Intent:", intent);
    console.log("Current Category:", currentCategory);
    console.log("Previous Category:", previousCategory);
    console.log("Contextual Follow-up:", contextualFollowUp);
    console.log("Final Category:", knownCategory);

    // --------------------------------
    // DIRECT MECHANIC REQUEST
    // --------------------------------

    if (intent === "find_mechanic") {
      if (knownCategory) {
        return createMechanicResponse(knownCategory);
      }

      return validateAIResponse({
        isRelevant: true,
        intent: "find_mechanic",
        problemTitle: "Mechanic Request",

        summary:
          "Sure, I can help you find a nearby repair professional. Which appliance needs repair?",

        category: null,
        needMechanic: false,

        clarification: "Which appliance do you need a mechanic for?",

        suggestedQuestions: [
          "Refrigerator mechanic",
          "AC mechanic",
          "Washing machine mechanic",
          "TV mechanic",
        ],
      });
    }

    // --------------------------------
    // CONVERSATION HISTORY
    // --------------------------------

    const conversation = safeHistory
      .map((item) => {
        if (!item || typeof item !== "object") {
          return null;
        }

        const role =
          item.role === "ai" || item.role === "assistant"
            ? "assistant"
            : item.role === "user"
              ? "user"
              : null;

        if (!role) return null;

        let content = cleanText(item.text, 500);

        const category = item.category || item.data?.category;

        if (ALLOWED_SERVICES.includes(category)) {
          content += ` Appliance category: ${category}.`;
        }

        const applianceName = cleanText(item.data?.appliance?.name, 80);

        if (applianceName) {
          content += ` Appliance: ${applianceName}.`;
        }

        return content ? { role, content } : null;
      })
      .filter(Boolean);

    // --------------------------------
    // SYSTEM PROMPT
    // --------------------------------

    const systemPrompt = `
You are FixNear AI, a friendly, natural and intelligent appliance repair assistant.

Your job is to talk naturally with users and help them understand appliance problems.

SUPPORTED SERVICES:
${JSON.stringify(ALLOWED_SERVICES)}

KNOWN CATEGORY FROM CONVERSATION:
${knownCategory || "Unknown"}

CURRENT INTENT:
${intent}

CONVERSATION RULES:

1. Talk naturally like a helpful chatbot.
2. Respond naturally to greetings such as "Hi", "Hello", "How are you?" and "What's up?"
3. Never repeat the same fixed greeting for every message.
4. If the user asks how you are, answer conversationally and then gently ask how you can help.
5. Remember previous conversation messages.
6. Understand short follow-up messages using conversation context.
7. Do not force appliance-related answers when the user is having casual conversation.
8. Do not unnecessarily repeat your introduction.
9. Keep responses friendly, concise and easy to understand.
10. If the user changes the topic, follow the new topic naturally.

APPLIANCE RULES:

1. Help with supported appliance and electrical repair categories.
2. If the user clearly mentions a different appliance, use its new category.
3. If the user asks for a mechanic, use the previously identified appliance when relevant.
4. Never ask again for an appliance if its category is clearly known in the current repair conversation.
5. Never invent an appliance brand or model.
6. Choose only one category from supported services.
7. If the appliance is unknown, category must be null.
8. Explain possible causes as possibilities, not confirmed faults.
9. Give only simple external checks and normal user controls.
10. Never instruct users to open appliance housings, touch internal electrical parts, handle refrigerants, or perform internal repairs.
11. If there is smoke, burning smell, overheating, electrical shock concern or gas leakage, advise stopping use and contacting a qualified professional.
12. Never invent exact repair prices.
13. Ask only useful follow-up questions, maximum 3.
14. Do not claim a mechanic has been found. The application performs the actual search.

CATEGORY CONTEXT:

Use the known category only when the user's current message is a relevant follow-up to the previous appliance discussion.

Do not attach an old appliance category to unrelated small talk or a new unrelated topic.

For a mechanic request with a known category:
- needMechanic = true
- Use the known category.
- clarification = empty string.

For a mechanic request without a known category:
- needMechanic = false.
- category = null.
- Ask which appliance needs repair.

For greetings and casual conversation:
- Respond naturally.
- Do not force an appliance diagnosis.
- category = null.
- needMechanic = false.
- isRelevant = true.

For unrelated questions:
- Respond politely and briefly.
- Do not pretend the question is an appliance issue.
- category = null.
- needMechanic = false.
- isRelevant = false.

Return only valid JSON in this structure:

{
  "isRelevant": true,
  "intent": "greeting",
  "problemTitle": "Friendly conversation",
  "category": null,
  "appliance": {
    "name": "",
    "brand": "",
    "model": ""
  },
  "problem": {
    "symptoms": [],
    "severity": "unknown",
    "confidence": "low"
  },
  "summary": "Your natural conversational response",
  "possibleCauses": [],
  "advice": [],
  "warning": "",
  "needMechanic": false,
  "requiresProfessional": false,
  "clarification": "",
  "followUpQuestions": [],
  "suggestedQuestions": []
}

Always return valid JSON. No Markdown outside JSON.
`;

    // --------------------------------
    // GROQ REQUEST
    // --------------------------------

    const completion = await groq.chat.completions.create({
      model: process.env.GROQ_MODEL || "openai/gpt-oss-120b",

      messages: [
        {
          role: "system",
          content: systemPrompt,
        },

        ...conversation,

        {
          role: "user",
          content: problem.trim(),
        },
      ],

      temperature: 0.7,
      max_tokens: 1500,

      response_format: {
        type: "json_object",
      },
    });

    const content = completion.choices[0]?.message?.content;

    if (!content) {
      throw new Error("AI returned an empty response");
    }

    const result = JSON.parse(content);

    const validated = validateAIResponse(result);

    // --------------------------------
    // CATEGORY FALLBACK
    // --------------------------------

    if (!validated.category && knownCategory && validated.isRelevant) {
      validated.category = knownCategory;
    }

    if (validated.category && !validated.appliance.name) {
      validated.appliance.name = validated.category.replace(" Repair", "");
    }

    // --------------------------------
    // FINAL MECHANIC INTENT CHECK
    // --------------------------------

    if (intent === "find_mechanic" && validated.category) {
      validated.needMechanic = true;
      validated.requiresProfessional = true;
      validated.intent = "find_mechanic";
      validated.clarification = "";
    }

    if (!validated.category) {
      validated.needMechanic = false;
    }

    return validated;
  } catch (error) {
    console.error("Groq AI Service Error:", error);

    throw new Error(error.message || "Unable to analyse your message");
  }
};
