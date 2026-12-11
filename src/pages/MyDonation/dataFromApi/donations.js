import apiClient from "../../../redux/Services/apiClient.js";
import { restoreSession } from "../../../redux/Services/registerService.js";

const pageSize = 100;
const localPhotoPrefix = "/api/v1/donation-photos/";

async function fetchPages({ endpoint, collection, key, label, signal }) {
  const rows = new Map();
  let totalPages = 1;

  for (let page = 1; page <= totalPages; page += 1) {
    const { data } = await apiClient.get(endpoint, {
      params: { page, limit: pageSize },
      signal,
      timeout: 10000,
    });
    const items = data?.data?.[collection];
    const pageCount = data?.data?.pagination?.totalPages;
    if (
      data?.success !== true ||
      !Array.isArray(items) ||
      !Number.isSafeInteger(pageCount) ||
      pageCount < 0 ||
      items.some((row) => typeof row?.[key] !== "string" || !row[key])
    ) {
      throw new Error(`The server returned an unexpected ${label} list.`);
    }

    totalPages = page === 1 ? pageCount : Math.min(totalPages, pageCount);
    for (const row of items) rows.set(row[key], row);
  }

  return [...rows.values()];
}

function requireApi() {
  if (!apiClient.defaults.baseURL?.trim()) {
    throw new Error("Set VITE_API_BASE_URL to connect to the donation API.");
  }
}

async function withDonorSession(request, { userId, signal }) {
  requireApi();
  try {
    return await request();
  } catch (error) {
    if (error?.response?.status !== 401 || signal?.aborted) throw error;

    const session = await restoreSession();
    const { user } = session.data;
    if (user.id !== userId || user.role !== "donor") {
      throw new Error("Your session changed. Sign in as a donor to continue.", {
        cause: error,
      });
    }
    return request();
  }
}

export function getMyDonations({ userId, signal }) {
  return withDonorSession(
    () => fetchPages({
      endpoint: "/donations",
      collection: "donations",
      key: "reference",
      label: "donation",
      signal,
    }),
    { userId, signal },
  );
}

export function getMyDonation(reference, { userId, signal }) {
  return withDonorSession(
    async () => {
      const { data } = await apiClient.get(
        `/donations/${encodeURIComponent(reference)}`,
        { signal, timeout: 10000 },
      );
      const donation = data?.data?.donation;
      if (data?.success !== true || donation?.reference !== reference) {
        throw new Error("The server returned an unexpected donation response.");
      }
      return donation;
    },
    { userId, signal },
  );
}

export async function getPickupServiceAreas({ signal }) {
  requireApi();
  return fetchPages({
    endpoint: "/service-areas",
    collection: "serviceAreas",
    key: "id",
    label: "service area",
    signal,
  });
}

export function donationImageProps(url) {
  if (typeof url !== "string" || !url.startsWith(localPhotoPrefix)) return { src: url };

  return {
    src: apiClient.getUri({ url: url.slice("/api/v1".length) }),
    crossOrigin: "use-credentials",
  };
}

export async function submitDonation(payload, { userId, signal, photos = [] }) {
  let body = payload;
  const config = { signal, timeout: 10000 };
  if (photos.length > 0) {
    body = new FormData();
    body.append("donation", JSON.stringify(payload));
    for (const photo of photos) body.append("photos", photo);
    config.headers = { "Content-Type": undefined };
    config.timeout = 30000;
  }

  const { data } = await withDonorSession(
    () => apiClient.post("/donations", body, config),
    { userId, signal },
  );
  if (data?.success !== true || typeof data?.data?.donation?.reference !== "string") {
    throw new Error("The server returned an unexpected donation response.");
  }
  return data.data.donation;
}
