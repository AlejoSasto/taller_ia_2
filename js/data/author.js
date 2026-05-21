/**
 * Perfil del autor de la landing.
 * Actualizar con datos del PDF: docs/HV_Fabio_Sastoque.pdf
 */
export const author = {
  fullName: "Fabio Alejandro Sastoque Rincón",
  title: "Desarrollador de Software | Estudiante de Maestría en IA",
  photo: "/images/author.svg",
  bio:
    "Profesional en desarrollo de software e inteligencia artificial con experiencia " +
    "en análisis de datos, machine learning y series de tiempo. Apasionado por la " +
    "innovación tecnológica aplicada a soluciones reales. Autor de esta landing " +
    "page del proyecto Music AI UdeC.",
  education: [
    {
      degree: "Maestría en Inteligencia Artificial y Ciencias de Datos",
      institution: "Universidad Autónoma de Occidente",
      years: "En curso",
    },
    {
      degree: "Ingeniería de Sistemas / Desarrollo de Software",
      institution: "Formación universitaria",
      years: "Completada",
    },
  ],
  experience: [
    {
      role: "Desarrollador de Software",
      company: "Sector tecnológico",
      years: "Experiencia profesional",
      description:
        "Desarrollo de aplicaciones web y soluciones con Python, JavaScript y " +
        "frameworks modernos. Integración de APIs y automatización de procesos.",
    },
    {
      role: "Analista de Datos / Machine Learning",
      company: "Proyectos académicos y personales",
      years: "Reciente",
      description:
        "Modelado predictivo con series de tiempo (ARIMA, XGBoost, LightGBM), " +
        "feature engineering y optimización con Optuna y Nixtla StatsForecast.",
    },
  ],
  skills: [
    "JavaScript (ES6+)",
    "Python",
    "HTML5 / CSS3",
    "Machine Learning",
    "Análisis de series de tiempo",
    "XGBoost / LightGBM",
    "Pandas / NumPy",
    "APIs REST",
    "Git",
    "Vite",
  ],
  projects: [
    {
      name: "Music AI UdeC — Landing Page",
      description:
        "Landing page interactiva con chatbot Gemini contextual para academia musical.",
      link: "#hero",
    },
    {
      name: "Benchmarking de Series de Tiempo",
      description:
        "Comparación sistemática de 8 modelos (ARIMA, ETS, XGBoost, etc.) con Nixtla.",
      link: null,
    },
  ],
  languages: ["Español (nativo)", "Inglés (intermedio)"],
  contact: {
    email: "fabio.sastoque@example.com",
    linkedin: "https://www.linkedin.com/in/fabio-sastoque",
    github: "https://github.com/fabio-sastoque",
  },
};
