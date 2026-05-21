export const ENV = {
  GEMINI_API_KEY: import.meta.env.VITE_GEMINI_API_KEY ?? "",
  GEMINI_MODEL: import.meta.env.VITE_GEMINI_MODEL ?? "gemini-2.0-flash",

  validate() {
    if (!this.GEMINI_API_KEY || this.GEMINI_API_KEY.trim() === "") {
      throw new Error(
        "Falta VITE_GEMINI_API_KEY. Copia .env.example a .env y agrega tu API key."
      );
    }
  },

  isConfigured() {
    return Boolean(this.GEMINI_API_KEY && this.GEMINI_API_KEY.trim() !== "");
  },
};
