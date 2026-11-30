import prisma from "@/lib/prisma";
import { errorResponse, successResponse } from "@/lib/apiResponse";

export async function GET() {
  try {
    const speakers = await prisma.speaker.findMany({
      select: {
        name: true,
        bio: true,
        photo: true,
        activities: {
          select: {
            title: true,
            startDate: true,
          },
          orderBy: {
            startDate: "asc",
          },
        },
      },
    });

    return successResponse(speakers);
  } catch (error) {
    console.error("Error fetching speakers:", error);

    return errorResponse("An unexpected error occurred", 500);
  }
}
    