import {
  errorResponse,
  handleRouteError,
  successResponse,
} from "@/lib/apiResponse";
import { deleteArtwork, getArtworkById, updateArtwork } from "@/lib/artworkService";
import { updateArtworkSchema } from "@/lib/validation";

export async function GET(_request, context) {
  try {
    const { id } = await context.params;
    const artwork = await getArtworkById(id);

    if (!artwork) {
      return errorResponse("Artwork not found", 404);
    }

    return successResponse(artwork);
  } catch (error) {
    return handleRouteError(error);
  }
}

export async function PUT(request, context) {
  try {
    const { id } = await context.params;
    const body = await request.json();
    const payload = updateArtworkSchema.parse(body);
    const artwork = await updateArtwork(id, payload);

    if (!artwork) {
      return errorResponse("Artwork not found", 404);
    }

    return successResponse(artwork);
  } catch (error) {
    if (error instanceof SyntaxError) {
      return errorResponse("Request body must be valid JSON", 400);
    }

    return handleRouteError(error);
  }
}

export async function DELETE(_request, context) {
  try {
    const { id } = await context.params;
    const artwork = await deleteArtwork(id);

    if (!artwork) {
      return errorResponse("Artwork not found", 404);
    }

    return successResponse({ message: "Artwork deleted successfully" });
  } catch (error) {
    return handleRouteError(error);
  }
}
