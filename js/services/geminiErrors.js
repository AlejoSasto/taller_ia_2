/**
 * Error de la API Gemini con mensaje legible para el usuario.
 */
export class GeminiApiError extends Error {
  /**
   * @param {number} status
   * @param {string} userMessage
   * @param {string} [technicalMessage]
   */
  constructor(status, userMessage, technicalMessage) {
    super(technicalMessage ?? userMessage);
    this.name = "GeminiApiError";
    this.status = status;
    this.userMessage = userMessage;
  }
}

/**
 * Convierte la respuesta HTTP de Gemini en un mensaje claro en español.
 * @param {number} status
 * @param {string} bodyText
 * @returns {GeminiApiError}
 */
export function parseGeminiApiError(status, bodyText) {
  let apiMessage = "";
  let retrySeconds = null;
  let model = "";

  try {
    const json = JSON.parse(bodyText);
    apiMessage = json?.error?.message ?? "";
    model =
      json?.error?.details?.find((d) => d["@type"]?.includes("QuotaFailure"))
        ?.violations?.[0]?.quotaDimensions?.model ?? "";

    const retryInfo = json?.error?.details?.find((d) =>
      d["@type"]?.includes("RetryInfo")
    );
    if (retryInfo?.retryDelay) {
      const match = String(retryInfo.retryDelay).match(/(\d+)/);
      retrySeconds = match ? Number(match[1]) : null;
    }
    if (!retrySeconds && apiMessage) {
      const secMatch = apiMessage.match(/retry in (\d+)/i);
      if (secMatch) retrySeconds = Number(secMatch[1]);
    }
  } catch {
    apiMessage = bodyText;
  }

  if (status === 429) {
    const waitHint =
      retrySeconds != null
        ? ` Intenta de nuevo en unos ${Math.ceil(retrySeconds)} segundos.`
        : " Intenta más tarde o mañana (la cuota diaria se reinicia).";
    const modelHint = model ? ` Modelo: ${model}.` : "";
    return new GeminiApiError(
      status,
      "Límite de uso de la API alcanzado (plan gratuito: ~20 solicitudes por día por modelo)." +
        waitHint +
        modelHint +
        " Puedes cambiar VITE_GEMINI_MODEL en .env (ej. gemini-2.0-flash) o habilitar facturación en Google AI Studio.",
      apiMessage
    );
  }

  if (status === 401 || status === 403) {
    return new GeminiApiError(
      status,
      "API key inválida o sin permisos. Verifica VITE_GEMINI_API_KEY en tu archivo .env.",
      apiMessage
    );
  }

  if (status === 400) {
    return new GeminiApiError(
      status,
      "Solicitud rechazada por la API. Revisa que VITE_GEMINI_MODEL sea un modelo válido (ej. gemini-2.0-flash).",
      apiMessage
    );
  }

  if (status >= 500) {
    return new GeminiApiError(
      status,
      "El servicio de Gemini no está disponible temporalmente. Intenta de nuevo en unos minutos.",
      apiMessage
    );
  }

  return new GeminiApiError(
    status,
    "No se pudo obtener respuesta del asistente. Revisa tu conexión y configuración.",
    apiMessage
  );
}
