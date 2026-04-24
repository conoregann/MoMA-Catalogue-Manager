import { NextResponse } from "next/server";
import { ZodError } from "zod";

export function successResponse(data, meta, status = 200) {
  return NextResponse.json(
    {
      success: true,
      data,
      ...(meta ? { meta } : {}),
    },
    { status },
  );
}

export function errorResponse(error, status = 500, details) {
  return NextResponse.json(
    {
      success: false,
      error,
      ...(details ? { details } : {}),
    },
    { status },
  );
}

export function handleRouteError(error) {
  if (error instanceof ZodError) {
    return errorResponse("Validation failed", 400, error.issues);
  }

  if (error?.name === "CastError") {
    return errorResponse("Invalid artwork id", 400);
  }

  return errorResponse(error?.message || "Internal server error", 500);
}
