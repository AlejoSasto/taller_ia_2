# Music AI UdeC — Landing Page

Landing page interactiva para la academia **Music AI UdeC** (Universidad de Cundinamarca), con exploración de géneros musicales y chatbot con **Google Gemini**.

## Stack

- HTML5 + CSS3 (BEM, custom properties, modo claro/oscuro)
- JavaScript ES6+ (módulos nativos)
- Vite 6
- Google AI Studio — modelo `gemini-flash-latest`

## Requisitos

- Node.js 18+
- API key de [Google AI Studio](https://aistudio.google.com/apikey)

## Instalación

```bash
cd music-ai-udec
npm install
cp .env.example .env
```

Edita `.env` y agrega tu clave:

```bash
VITE_GEMINI_API_KEY=tu_api_key_aqui
VITE_GEMINI_MODEL=gemini-flash-latest
```

## Desarrollo

```bash
npm run dev
```

Abre la URL que muestra Vite (normalmente `http://localhost:5173`).

## Build

```bash
npm run build
npm run preview
```

La salida queda en `dist/` lista para desplegar.

## Tests

```bash
npm run test
```

## Estructura

```
music-ai-udec/
├── index.html
├── css/           # estilos modulares
├── js/
│   ├── components/
│   ├── data/
│   ├── services/
│   └── utils/
├── public/images/
└── docs/
```

## Secciones

- **Hero** — presentación y CTA
- **Géneros** — Popular, Rock, Bachata, Merengue, Reguetón (acordeón)
- **Quiénes somos** — academia Music AI UdeC
- **Autor** — perfil (editar `js/data/author.js`)
- **Chatbot** — asistente IA contextual

## Seguridad de la API key

La key se incluye en el bundle del cliente. Antes de producción:

1. Restringe la key por dominio (HTTP referrer) en Google Cloud Console
2. No subas `.env` al repositorio

## Error 429 (cuota agotada)

Si ves `RESOURCE_EXHAUSTED` o el chatbot dice **"Límite de uso de la API"**:

1. **No es un fallo de conexión** — agotaste el cupo del plan gratuito (~20 solicitudes/día por modelo).
2. **Espera** el tiempo indicado en el mensaje (~30 s entre ráfagas, o hasta el día siguiente para la cuota diaria).
3. **Cambia el modelo** en `.env` (cada modelo tiene su propia cuota):
   ```bash
   VITE_GEMINI_MODEL=gemini-2.0-flash
   ```
   O prueba `gemini-2.0-flash-lite`. Evita `gemini-flash-latest` si ya agotaste la cuota de `gemini-3.5-flash`.
4. **Reinicia el servidor** tras editar `.env`: detén `npm run dev` y vuelve a ejecutarlo.
5. Para uso intensivo: habilita facturación en [Google AI Studio](https://aistudio.google.com/).

## Actualizar perfil del autor

1. Coloca el CV en `docs/HV_Fabio_Sastoque.pdf`
2. Actualiza `js/data/author.js` con los datos reales

## Autor

Fabio Alejandro Sastoque Rincón — Taller AI 2, Universidad de Cundinamarca.
