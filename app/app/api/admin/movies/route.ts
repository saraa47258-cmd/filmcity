import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { movieInputSchema } from "@/lib/validation";
import { z } from "zod";

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    const body = await request.json();
    const input = movieInputSchema.parse(body);

    const validGenres = await prisma.genre.findMany({
      where: { id: { in: input.genreIds } },
      select: { id: true },
    });

    if (validGenres.length !== input.genreIds.length) {
      return NextResponse.json({ message: "Invalid genre selection" }, { status: 400 });
    }

    const movie = await prisma.movie.create({
      data: {
        title: input.title,
        description: input.description,
        rating: input.rating,
        movieUrl: input.movieUrl,
        posterUrl: input.posterUrl,
        releaseYear: input.releaseYear ?? null,
        galleryUrls: input.galleryUrls,
        genres: {
          create: input.genreIds.map((genreId) => ({
            genre: { connect: { id: genreId } },
          })),
        },
      },
    });

    revalidatePath("/en");
    revalidatePath("/ar");

    return NextResponse.json(movie, { status: 201 });
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: error.issues[0]?.message ?? "Invalid data" }, { status: 400 });
    }
    return NextResponse.json({ message: "Failed to create movie" }, { status: 500 });
  }
}
