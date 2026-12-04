require("dotenv").config();
const { Client, LocalAuth } = require("whatsapp-web.js");
const qrcode = require("qrcode-terminal");
const Groq = require("groq-sdk");

// --- CONFIGURAZIONE ---
const TARGET_GROUP_NAME = process.env.TARGET_GROUP_NAME;
const YOUR_NUMBER = process.env.YOUR_NUMBER;
const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

// --- VOCABOLARIO ---
const VOCABOLARIO = [
  "sgrumba",
  "budol",
  "sbumol",
  "bumol",
  "deurbenz",
  "derbeur",
  "glabol",
  "uuirp",
  "beu",
  "jrdns",
  "ghebertz",
  "furdunz",
  "fubol",
  "vulnus",
  "gabbadortil",
  "dortil",
  "tucols",
  "tuco",
  "magadortil",
  "durnddst",
  "giacherbons",
  "lulso",
  "bartosz",
  "tocototto",
  "cioppobordo",
  "popidortil",
  "trombo",
  "bomboclaat",
  "dundol",
  "sgarrabagogni",
  "fumbler",
];

const SYSTEM_PROMPT = `Sei un membro di un gruppo WhatsApp siciliano con uno slang assurdo e unico.
Il gruppo ha inventato nel tempo queste parole nonsense che usate tra di voi: ${VOCABOLARIO.join(", ")}.
Quando rispondi devi:
- Usare 1 o 2 di queste parole in modo naturale nella frase
- Essere breve (massimo 1-2 frasi)
- Essere divertente e nonsense, nello stile del gruppo
- NON spiegare le parole, usale e basta
- Rispondere in italiano siciliano/informale`;

const randomDelay = (min = 2000, max = 5000) =>
  new Promise((res) =>
    setTimeout(res, Math.floor(Math.random() * (max - min + 1)) + min),
  );

const getLastMessages = async (chat, limit = 10) => {
  const messages = await chat.fetchMessages({ limit });
  return messages
    .filter((m) => !m.fromMe)
    .map((m) => `${m._data.notifyName ?? "Utente"}: ${m.body}`)
    .join("\n");
};

const generateReply = async (context) => {
  const completion = await groq.chat.completions.create({
    model: "openai/gpt-oss-20b",
    messages: [
      { role: "system", content: SYSTEM_PROMPT },
      {
        role: "user",
        content: `Contesto degli ultimi messaggi del gruppo:\n${context}\n\nRispondi in modo breve e nonsense usando il vocabolario del gruppo.`,
      },
    ],
    max_tokens: 100,
    temperature: 1.2,
  });

  return completion.choices[0]?.message?.content?.trim() ?? "dundol";
};
