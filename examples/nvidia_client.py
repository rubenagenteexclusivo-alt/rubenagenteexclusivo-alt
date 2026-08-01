"""
Ejemplo de cliente de inferencia IA — NVIDIA AI (compatible con OpenAI).

Usa el SDK oficial de OpenAI apuntando al endpoint de NVIDIA. Las credenciales
se leen SIEMPRE de variables de entorno; nunca se escriben en el código.

Requisitos:
    pip install openai python-dotenv

Uso:
    cp ../.env.example ../.env   # y rellena NVIDIA_API_KEY
    python nvidia_client.py
"""

import os
import sys

try:
    from dotenv import load_dotenv

    load_dotenv()  # carga .env si está presente
except ImportError:
    # python-dotenv es opcional; las variables pueden venir del entorno.
    pass

from openai import OpenAI


def build_client() -> OpenAI:
    api_key = os.environ.get("NVIDIA_API_KEY") or os.environ.get("OPENAI_API_KEY")
    base_url = os.environ.get(
        "NVIDIA_BASE_URL", "https://integrate.api.nvidia.com/v1"
    )

    if not api_key:
        sys.exit(
            "Falta la credencial. Define NVIDIA_API_KEY en el entorno o en .env "
            "(ver .env.example)."
        )

    # La compatibilidad con OpenAI permite reutilizar el SDK sin cambios,
    # solo redirigiendo base_url y api_key hacia NVIDIA.
    return OpenAI(api_key=api_key, base_url=base_url)


def main() -> None:
    client = build_client()
    model = os.environ.get("NVIDIA_MODEL", "meta/llama-3.1-70b-instruct")

    response = client.chat.completions.create(
        model=model,
        messages=[
            {"role": "system", "content": "Eres un asistente conciso."},
            {"role": "user", "content": "Confirma en una frase que la conexión funciona."},
        ],
        temperature=0.2,
        max_tokens=64,
    )

    print(f"Modelo: {model}")
    print(response.choices[0].message.content)


if __name__ == "__main__":
    main()
