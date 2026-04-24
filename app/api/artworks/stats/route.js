import { handleRouteError, successResponse } from "@/lib/apiResponse";
import { getArtworkStats } from "@/lib/artworkService";
import { artworkQuerySchema } from "@/lib/validation";

export async function GET(request) {
  try {
    const query = artworkQuerySchema.parse(
      Object.fromEntries(request.nextUrl.searchParams),
    );
    const stats = await getArtworkStats(query);

    return successResponse(stats);
  } catch (error) {
    return handleRouteError(error);
  }
}
