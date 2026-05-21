function artist(name, songs) {
  const seed = encodeURIComponent(name.replace(/\s/g, "-"));
  return {
    name,
    image: `https://picsum.photos/seed/${seed}/200/200`,
    songs,
  };
}

export const genres = [
  {
    id: "popular",
    name: "Popular",
    icon: "🎤",
    description:
      "Música popular contemporánea — éxitos globales en radios y streaming.",
    artists: [
      artist("Taylor Swift", ["Cruel Summer", "Anti-Hero", "Blank Space"]),
      artist("The Weeknd", ["Blinding Lights", "Save Your Tears", "Starboy"]),
      artist("Dua Lipa", ["Levitating", "Don't Start Now", "New Rules"]),
      artist("Ed Sheeran", ["Shape of You", "Perfect", "Photograph"]),
      artist("Bruno Mars", ["Uptown Funk", "24K Magic", "That's What I Like"]),
    ],
  },
  {
    id: "rock",
    name: "Rock",
    icon: "🎸",
    description:
      "Desde clásicos hasta rock alternativo contemporáneo.",
    artists: [
      artist("Queen", ["Bohemian Rhapsody", "Don't Stop Me Now", "We Will Rock You"]),
      artist("Led Zeppelin", ["Stairway to Heaven", "Whole Lotta Love", "Kashmir"]),
      artist("Foo Fighters", ["Everlong", "The Pretender", "Learn to Fly"]),
      artist("Arctic Monkeys", ["Do I Wanna Know?", "R U Mine?", "505"]),
      artist("Soda Stereo", [
        "De Música Ligera",
        "Persiana Americana",
        "Cuando Pase el Temblor",
      ]),
    ],
  },
  {
    id: "bachata",
    name: "Bachata",
    icon: "💃",
    description:
      "Género originario de República Dominicana, romántico y bailable.",
    artists: [
      artist("Romeo Santos", ["Propuesta Indecente", "Eres Mía", "Imitadora"]),
      artist("Aventura", ["Obsesión", "Un Beso", "El Perdedor"]),
      artist("Prince Royce", ["Darte un Beso", "Corazón Sin Cara", "Stand By Me"]),
      artist("Juan Luis Guerra", [
        "Bachata Rosa",
        "Burbujas de Amor",
        "Estrellitas y Duendes",
      ]),
      artist("Frank Reyes", ["Princesa", "Tú Eres Ajena", "Amor a Distancia"]),
    ],
  },
  {
    id: "merengue",
    name: "Merengue",
    icon: "🥁",
    description: "Ritmo dominicano contagioso, ideal para bailar.",
    artists: [
      artist("Juan Luis Guerra", [
        "Ojalá Que Llueva Café",
        "La Bilirrubina",
        "A Pedir Su Mano",
      ]),
      artist("Elvis Crespo", ["Suavemente", "Tu Sonrisa", "Píntame"]),
      artist("Olga Tañón", ["Es Mentiroso", "Muchacho Malo", "Basta Ya"]),
      artist("Wilfrido Vargas", ["El Africano", "El Baile del Perrito", "Volveré"]),
      artist("Eddy Herrera", ["Pegadito", "Ven a Bailar", "Tortura"]),
    ],
  },
  {
    id: "regueton",
    name: "Reguetón",
    icon: "🔥",
    description:
      "Género urbano nacido en Puerto Rico, dominante en la música latina actual.",
    artists: [
      artist("Bad Bunny", ["Tití Me Preguntó", "Me Porto Bonito", "Yonaguni"]),
      artist("Daddy Yankee", ["Gasolina", "Dura", "Despacito (feat. Luis Fonsi)"]),
      artist("J Balvin", ["Mi Gente", "Ay Vamos", "In Da Getto"]),
      artist("Karol G", ["Tusa", "Provenza", "Bichota"]),
      artist("Don Omar", ["Danza Kuduro", "Dile", "Dale Don Dale"]),
    ],
  },
];
