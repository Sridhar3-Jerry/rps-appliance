import "server-only";
import { BUSINESS_CONFIG } from "@/config/business";
import type { GoogleReview, GoogleReviewsData } from "@/types";

interface PlacesNewReview {
  name?: string;
  rating?: number;
  relativePublishTimeDescription?: string;
  publishTime?: string;
  text?: {
    text?: string;
  };
  originalText?: {
    text?: string;
  };
  authorAttribution?: {
    displayName?: string;
    uri?: string;
    photoUri?: string;
  };
}

interface PlacesNewResponse {
  displayName?: {
    text?: string;
  };
  rating?: number;
  userRatingCount?: number;
  googleMapsUri?: string;
  reviews?: PlacesNewReview[];
}

/**
 * Fetches verified business rating and genuine customer reviews from the
 * Google Places API (New) on the server side only.
 *
 * Returns `null` when GOOGLE_PLACES_API_KEY or GOOGLE_PLACE_ID are not set,
 * or if the API returns incomplete/invalid data. Never fabricates ratings or reviews.
 */
export async function getGoogleReviews(): Promise<GoogleReviewsData | null> {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY?.trim();
  const placeId = process.env.GOOGLE_PLACE_ID?.trim();

  if (!apiKey || !placeId) {
    return null;
  }

  try {
    const endpoint = `https://places.googleapis.com/v1/places/${encodeURIComponent(placeId)}`;
    const response = await fetch(endpoint, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        "X-Goog-Api-Key": apiKey,
        "X-Goog-FieldMask":
          "displayName,rating,userRatingCount,googleMapsUri,reviews",
      },
      next: { revalidate: 3600 },
    });

    if (!response.ok) {
      return null;
    }

    const data = (await response.json()) as PlacesNewResponse;

    if (
      typeof data.rating !== "number" ||
      typeof data.userRatingCount !== "number" ||
      data.userRatingCount <= 0
    ) {
      return null;
    }

    const reviews: GoogleReview[] = (data.reviews ?? [])
      .filter(
        (r) =>
          typeof r.rating === "number" &&
          Boolean(r.authorAttribution?.displayName)
      )
      .map((r, index) => ({
        id: r.name || `google-review-${index}`,
        authorName: r.authorAttribution!.displayName!,
        authorPhotoUrl: r.authorAttribution?.photoUri,
        authorProfileUrl: r.authorAttribution?.uri,
        rating: r.rating!,
        text: (r.text?.text || r.originalText?.text || "").trim(),
        relativeTime: r.relativePublishTimeDescription || "",
        publishTime: r.publishTime,
      }));

    return {
      placeName: data.displayName?.text || BUSINESS_CONFIG.name,
      rating: Number(data.rating.toFixed(1)),
      totalReviewCount: data.userRatingCount,
      googleMapsUrl:
        BUSINESS_CONFIG.google.reviewsUrl || data.googleMapsUri || undefined,
      writeReviewUrl:
        BUSINESS_CONFIG.google.writeReviewUrl ||
        `https://search.google.com/local/writereview?placeid=${encodeURIComponent(placeId)}`,
      reviews,
    };
  } catch {
    return null;
  }
}
