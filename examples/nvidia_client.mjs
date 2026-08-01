/**
 * Ejemplo de cliente de inferencia IA — NVIDIA AI (compatible con OpenAI).
 *
 * Usa el SDK oficial de OpenAI apuntando al endpoint de NVIDIA. Las
 * credenciales se leen SIEMPRE de variables de entorno; nunca se escriben en
 * el código.
 *
 * Requisitos:
 *     npm install openai
 *
 * Uso:
 *     cp ../.env.example ../.env   # y rellena NVIDIA_API_KEY
 *     node --env-file=../.env nvidia_client.mjs
 */

import OpenAI from "openai";

const apiKey = process.env.NVIDIA_API_KEY || process.env.OPENAI_API_KEY;
const baseURL =
  process.env.NVIDIA_BASE_URL || "https://integrate.api.nvidia.com/v1";
const model = process.env.NVIDIA_MODEL || "meta/llama-3.1-70b-instruct";

if (!apiKey) {
  console.error(
    "Falta la credencial. Define NVIDIA_API_KEY en el entorno o en .env " +
      "(ver .env.example).",
  );
  process.exit(1);
}

// La compatibilidad con OpenAI permite reutilizar el SDK sin cambios,
// solo redirigiendo baseURL y apiKey hacia NVIDIA.
const client = new OpenAI({ apiKey, baseURL });

const response = await client.chat.completions.create({
  model,
  messages: [
    { role: "system", content: "Eres un asistente conciso." },
    {
      role: "user",
      content: "Confirma en una frase que la conexión funciona.",
    },
  ],
  temperature: 0.2,
  max_tokens: 64,
});

console.log(`Modelo: ${model}`);
console.log(response.choices[0].message.content);
