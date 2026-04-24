import {
  errorResponse,
  handleRouteError,
  successResponse,
} from "@/lib/apiResponse";
import { createArtwork, listArtworks } from "@/lib/artworkService";
import { artworkQuerySchema, artworkSchema } from "@/lib/validation";

export async function GET(request) {
  try {
    const query = artworkQuerySchema.parse(
      Object.fromEntries(request.nextUrl.searchParams),
    );
    const result = await listArtworks(query);

    return successResponse(result.data, result.meta);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function POST(request) {
  try {
    const body = await request.json();
    const payload = artworkSchema.parse(body);
    const artwork = await createArtwork(payload);

    return successResponse(artwork, null, 201);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return errorResponse("Request body must be valid JSON", 400);
    }

    return handleRouteError(error);
  }
}
