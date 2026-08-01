# Ejemplos — Cliente de inferencia NVIDIA AI (compatible OpenAI)

Ejemplos mínimos de conexión a la [infraestructura de inferencia NVIDIA AI](../docs/infraestructura-nvidia-ai.md).
Ambos leen las credenciales de variables de entorno (ver [`.env.example`](../.env.example)).

## Python

```bash
pip install openai python-dotenv
cp ../.env.example ../.env   # y rellena NVIDIA_API_KEY
python nvidia_client.py
```

## Node.js

```bash
npm install openai
cp ../.env.example ../.env   # y rellena NVIDIA_API_KEY
node --env-file=../.env nvidia_client.mjs
```

> Ninguno de los ejemplos contiene claves. La credencial se toma de
> `NVIDIA_API_KEY` (o `OPENAI_API_KEY`) desde el entorno o el archivo `.env`.
