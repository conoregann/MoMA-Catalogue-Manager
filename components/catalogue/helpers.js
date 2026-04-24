export const sortOptions = [
  { value: "title-asc", label: "Title A-Z" },
  { value: "title-desc", label: "Title Z-A" },
  { value: "date-asc", label: "Date Oldest" },
  { value: "date-desc", label: "Date Newest" },
  { value: "newest", label: "Recently Added" },
];

export function buildParams(values) {
  const params = new URLSearchParams();

  Object.entries(values).forEach(([key, value]) => {
    if (value !== undefined && value !== null && value !== "") {
      params.set(key, value);
    }
  });

  return params.toString();
}

export function formatNumber(value) {
  return new Intl.NumberFormat("en-IE").format(value || 0);
}

export async function readApiResponse(response) {
  const body = await response.json();

  if (!response.ok || !body.success) {
    const details = body.details?.map((item) => item.message).join(", ");
    throw new Error(details || body.error || "Request failed");
  }

  return body;
}
