import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { prisma } from "@/lib/db";
import { getAdminSession } from "@/lib/auth";
import { movieInputSchema } from "@/lib/validation";
import { z } from "zod";

type RouteParams = {
  params: Promise<{ id: string }>;
};

export async function GET(request: Request, { params }: RouteParams) {
  const { id } = await params;
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  const movie = await prisma.movie.findUnique({
    where: { id },
    include: {
      genres: {
        include: {
          genre: true,
        },
      },
    },
  });

  if (!movie) {
    return NextResponse.json({ message: "Movie not found" }, { status: 404 });
  }

  return NextResponse.json(movie);
}

export async function PUT(request: Request, { params }: RouteParams) {
  const { id } = await params;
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

    const movie = await prisma.movie.update({
      where: { id },
      data: {
        title: input.title,
        description: input.description,
        rating: input.rating,
        movieUrl: input.movieUrl,
        posterUrl: input.posterUrl,
        releaseYear: input.releaseYear ?? null,
        galleryUrls: input.galleryUrls,
        genres: {
          deleteMany: {},
          create: input.genreIds.map((genreId) => ({
            genre: { connect: { id: genreId } },
          })),
        },
      },
    });

    revalidatePath("/en");
    revalidatePath("/ar");
    revalidatePath(`/en/movies/${id}`);
    revalidatePath(`/ar/movies/${id}`);

    return NextResponse.json(movie);
  } catch (error) {
    if (error instanceof z.ZodError) {
      return NextResponse.json({ message: error.issues[0]?.message ?? "Invalid data" }, { status: 400 });
    }
    return NextResponse.json({ message: "Failed to update movie" }, { status: 500 });
  }
}

export async function DELETE(request: Request, { params }: RouteParams) {
  const { id } = await params;
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
  }

  try {
    await prisma.movie.delete({ where: { id } });
    revalidatePath("/en");
    revalidatePath("/ar");
    revalidatePath(`/en/movies/${id}`);
    revalidatePath(`/ar/movies/${id}`);
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ message: "Failed to delete movie" }, { status: 500 });
  }
}
