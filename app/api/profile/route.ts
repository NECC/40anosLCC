import { headers } from "next/headers";
import { auth } from "@/lib/auth/auth";
import prisma from "@/lib/prisma";
import { errorResponse, successResponse } from "@/lib/apiResponse";

export async function GET() {
  const session = await auth.api.getSession({ headers: await headers() });

  if (!session) {
    return errorResponse("Authentication required", 401);
  }

  const userId = session.user.id;

  const badges = await prisma.badge.findMany({
    select: {
      name: true,
      points: true,
      description: true,
      image: true,
      users: {
        where: { userId },
        select: { id: true },
      },
    },
    orderBy: { name: "asc" },
  });

  const myBadges = badges.map((badge) => ({
    name: badge.name,
    points: badge.points,
    description: badge.description,
    image: badge.image,
    status:
      badge.users.length > 0 ? ("COMPLETE" as const) : ("PENDING" as const),
  }));

  const myPoints = badges.reduce(
    (sum, badge) => sum + (badge.users.length > 0 ? badge.points : 0),
    0,
  );

  return successResponse({ myBadges, myPoints });
}
