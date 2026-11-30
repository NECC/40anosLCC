import { headers } from "next/headers";
import { NextResponse } from "next/server";
import { auth } from "@/lib/auth/auth"; // ajusta ao caminho real

export async function GET() {
  const session = await auth.api.getSession({
    headers: await headers(),
  });

  if (!session?.user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const userId = session.user.id;

  // TODO: ir buscar à BD com o ORM que usam (Prisma/Drizzle/...)
  // - qrToken e role do utilizador
  // - points (soma dos pontos)
  // - rank (posição no ranking global)
  // - contagens de sessions, workshops, nightActivities e badges

  return NextResponse.json({
    qrToken: "...",
    points: 0,
    role: "USER",
    rank: 1,
    stats: {
      sessions: "0/0",       // string, p.ex. "3/10"
      workshops: "0/0",
      nightActivities: "0/0",
      badgesCount: 0,
    },
  });
}