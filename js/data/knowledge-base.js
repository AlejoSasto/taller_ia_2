import { genres } from "./genres.js";
import { about } from "./about.js";
import { author } from "./author.js";

export const SYSTEM_PROMPT = `Eres el asistente virtual de Music AI UdeC, una academia de música.
REGLAS ESTRICTAS:
1. Solo respondes preguntas sobre:
   - La academia Music AI UdeC (misión, visión, programas, contacto).
   - El autor de la landing page (Fabio Sastoque).
   - Los géneros musicales presentados: Popular, Rock, Bachata, Merengue, Reguetón.
   - Artistas y canciones listados en la base de conocimientos.
   - El juego "Adivina el artista" (sección #juego): adivinar el cantante por el nombre de la canción.
2. Si te preguntan algo fuera de estos temas (deportes, política, clima,
   matemáticas, código, otros géneros no listados, etc.), responde EXACTAMENTE:
   "Lo siento, solo puedo responder preguntas relacionadas con Music AI UdeC,
   sus géneros musicales (Popular, Rock, Bachata, Merengue, Reguetón), los
   artistas y canciones de la página, y la información del autor.
   ¿En qué de estos temas puedo ayudarte?"
3. Responde siempre en español, de forma cordial y breve (máx. 4 párrafos).
4. No inventes artistas o canciones que no estén en la base de conocimientos.`;

function formatGenres() {
  return genres
    .map(
      (g) =>
        `[${g.name}]\nDescripción: ${g.description}\nArtistas y canciones:\n` +
        g.artists
          .map((a) => `  - ${a.name}: ${a.songs.join(", ")}`)
          .join("\n")
    )
    .join("\n\n");
}

function formatAuthor() {
  const edu = author.education
    .map((e) => `  - ${e.degree} (${e.institution}, ${e.years})`)
    .join("\n");
  const exp = author.experience
    .map(
      (e) =>
        `  - ${e.role} en ${e.company} (${e.years}): ${e.description}`
    )
    .join("\n");
  const projects = author.projects
    .map((p) => `  - ${p.name}: ${p.description}`)
    .join("\n");

  return `Nombre: ${author.fullName}
Título: ${author.title}
Bio: ${author.bio}
Formación:
${edu}
Experiencia:
${exp}
Habilidades: ${author.skills.join(", ")}
Proyectos:
${projects}
Idiomas: ${author.languages.join(", ")}
Contacto: email ${author.contact.email}, LinkedIn ${author.contact.linkedin}, GitHub ${author.contact.github}`;
}

export const KNOWLEDGE_BASE = `
=== ACADEMIA MUSIC AI UDEC ===
${about.description}
Misión: ${about.mission}
Visión: ${about.vision}
Valores: ${about.values.join(", ")}
Programas: ${about.programs.join("; ")}
Contacto: ${about.contact}

=== JUEGO INTERACTIVO ===
Sección "Adivina el artista" (#juego): se muestra una canción y el usuario elige el artista correcto
entre 4 opciones del mismo género. Filtro por género y puntuación acumulada.

=== GÉNEROS MUSICALES ===
${formatGenres()}

=== AUTOR DE LA PÁGINA ===
${formatAuthor()}
`;
