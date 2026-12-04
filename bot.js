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
