import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const genres = [
  "Action",
  "Drama",
  "Sci-Fi",
  "Thriller",
  "Romance",
  "Animation",
  "Fantasy",
  "Comedy",
  "Adventure",
  "Mystery",
];

const movies = [
  {
    title: "Neon Divide",
    description:
      "A brilliant systems architect uncovers a hidden AI experiment that could rewrite memory itself. With time running out, she must decide between exposing the truth or protecting the people she loves.",
    rating: 8.6,
    movieUrl: "https://www.youtube.com/watch?v=ysz5S6PUM-U",
    posterUrl: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=800&auto=format&fit=crop",
    releaseYear: 2024,
    galleryUrls: JSON.stringify([
      "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1200&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?q=80&w=1200&auto=format&fit=crop",
    ]),
    genres: ["Sci-Fi", "Thriller"],
  },
  {
    title: "Silk Horizon",
    description:
      "A rising investigative journalist pieces together a decades-old conspiracy set against an opulent coastal city. The closer she gets to the truth, the more her own story unravels.",
    rating: 8.1,
    movieUrl: "https://www.youtube.com/watch?v=jNQXAC9IVRw",
    posterUrl: "https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=800&auto=format&fit=crop",
    releaseYear: 2023,
    galleryUrls: JSON.stringify(["https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=1200&auto=format&fit=crop"]),
    genres: ["Drama", "Mystery"],
  },
  {
    title: "Orbitfall",
    description:
      "After a catastrophic mission, a rescue pilot must guide a damaged crew through a collapsing space station while racing an incoming solar storm.",
    rating: 8.9,
    movieUrl: "https://www.youtube.com/watch?v=oUFJJNQGwhk",
    posterUrl: "https://images.unsplash.com/photo-1446776811953-b23d57bd21aa?q=80&w=800&auto=format&fit=crop",
    releaseYear: 2025,
    galleryUrls: JSON.stringify(["https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1200&auto=format&fit=crop"]),
    genres: ["Adventure", "Sci-Fi"],
  },
  {
    title: "Golden Hour",
    description:
      "A gifted photographer returns to her hometown and finds inspiration in an unexpected mentor. Their friendship forces her to choose between ambition and the life she once left behind.",
    rating: 7.7,
    movieUrl: "https://www.youtube.com/watch?v=aqz-KE-bpKQ",
    posterUrl: "https://images.unsplash.com/photo-1460881680858-30d872d5b530?q=80&w=800&auto=format&fit=crop",
    releaseYear: 2022,
    galleryUrls: JSON.stringify(["https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?q=80&w=1200&auto=format&fit=crop"]),
    genres: ["Romance", "Drama"],
  },
  {
    title: "Clockwork Harbor",
    description:
      "An ex-navy engineer discovers a smuggling ring using a forgotten submarine bay. She teams up with a detective to expose the city’s most powerful families.",
    rating: 7.9,
    movieUrl: "https://www.youtube.com/watch?v=2Vv-BfVoq4g",
    posterUrl: "https://images.unsplash.com/photo-1524985069026-dd778a71c7b4?q=80&w=800&auto=format&fit=crop",
    releaseYear: 2021,
    galleryUrls: JSON.stringify(["https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?q=80&w=1200&auto=format&fit=crop"]),
    genres: ["Action", "Thriller"],
  },
  {
    title: "Lumen Street",
    description:
      "A street magician with a secret past is pulled into a high-stakes heist that threatens to reveal his identity. The performance of his life begins.",
    rating: 7.4,
    movieUrl: "https://www.youtube.com/watch?v=DWcJFNfaw9c",
    posterUrl: "https://images.unsplash.com/photo-1500462918059-b1a0cb512f1d?q=80&w=800&auto=format&fit=crop",
    releaseYear: 2020,
    galleryUrls: JSON.stringify(["https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?q=80&w=1200&auto=format&fit=crop"]),
    genres: ["Action", "Mystery"],
  },
  {
    title: "Everglow",
    description:
      "When a quiet astronomer discovers a new comet, she becomes the face of a global phenomenon. Fame collides with the quiet life she desperately wants to keep.",
    rating: 7.2,
    movieUrl: "https://www.youtube.com/watch?v=K4TOrB7at0Y",
    posterUrl: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop",
    releaseYear: 2019,
    galleryUrls: JSON.stringify(["https://images.unsplash.com/photo-1462331940025-496dfbfc7564?q=80&w=1200&auto=format&fit=crop"]),
    genres: ["Drama", "Fantasy"],
  },
  {
    title: "Paper Moons",
    description:
      "A whimsical animator journeys into her own sketches to save a fading studio. The adventure blurs the line between imagination and reality.",
    rating: 8.0,
    movieUrl: "https://www.youtube.com/watch?v=6ZfuNTqbHE8",
    posterUrl: "https://images.unsplash.com/photo-1495567720989-cebdbdd97913?q=80&w=800&auto=format&fit=crop",
    releaseYear: 2018,
    galleryUrls: JSON.stringify(["https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=1200&auto=format&fit=crop"]),
    genres: ["Animation", "Fantasy"],
  },
  {
    title: "Maple & Iron",
    description:
      "Two rival chefs compete for a legendary restaurant while unknowingly falling for each other. The kitchen becomes the stage for a delicious rivalry.",
    rating: 7.6,
    movieUrl: "https://www.youtube.com/watch?v=6Dh-RL__uN4",
    posterUrl: "https://images.unsplash.com/photo-1478720568477-152d9b164e26?q=80&w=800&auto=format&fit=crop",
    releaseYear: 2020,
    galleryUrls: JSON.stringify(["https://images.unsplash.com/photo-1497032628192-86f99bcd76bc?q=80&w=1200&auto=format&fit=crop"]),
    genres: ["Comedy", "Romance"],
  },
  {
    title: "Midnight Atlas",
    description:
      "A globe-trotting archivist follows a mythic map across five continents. Each discovery reveals a clue about her missing father’s final expedition.",
    rating: 8.3,
    movieUrl: "https://www.youtube.com/watch?v=V75dMMIW2B4",
    posterUrl: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800&auto=format&fit=crop",
    releaseYear: 2023,
    galleryUrls: JSON.stringify(["https://images.unsplash.com/photo-1485846234645-a62644f84728?q=80&w=1200&auto=format&fit=crop"]),
    genres: ["Adventure", "Action"],
  },
];

async function main() {
  const genreMap = new Map<string, string>();

  for (const name of genres) {
    const genre = await prisma.genre.upsert({
      where: { name },
      update: {},
      create: { name },
    });
    genreMap.set(name, genre.id);
  }

  for (const movie of movies) {
    const existing = await prisma.movie.findFirst({
      where: { title: movie.title },
      select: { id: true },
    });

    if (existing) {
      await prisma.movie.update({
        where: { id: existing.id },
        data: {
          title: movie.title,
          description: movie.description,
          rating: movie.rating,
          movieUrl: movie.movieUrl,
          posterUrl: movie.posterUrl,
          releaseYear: movie.releaseYear,
          galleryUrls: movie.galleryUrls,
          genres: {
            deleteMany: {},
            create: movie.genres.map((genreName) => ({
              genre: { connect: { id: genreMap.get(genreName)! } },
            })),
          },
        },
      });
      continue;
    }

    await prisma.movie.create({
      data: {
        title: movie.title,
        description: movie.description,
        rating: movie.rating,
        movieUrl: movie.movieUrl,
        posterUrl: movie.posterUrl,
        releaseYear: movie.releaseYear,
        galleryUrls: movie.galleryUrls,
        genres: {
          create: movie.genres.map((genreName) => ({
            genre: { connect: { id: genreMap.get(genreName)! } },
          })),
        },
      },
    });
  }
}

main()
  .catch((error) => {
    console.error("Seed failed:", error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
