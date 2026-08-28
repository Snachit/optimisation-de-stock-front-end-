const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api/v1";

export async function fetchApi<T>(
  endpoint: string,
  options: RequestInit = {},
  fallbackData?: T
): Promise<T> {
  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  const headers = new Headers(options.headers || {});
  if (!headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (token && !headers.has("Authorization")) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  const url = `${API_BASE_URL}${endpoint.startsWith("/") ? endpoint : `/${endpoint}`}`;

  try {
    const res = await fetch(url, {
      ...options,
      headers,
    });

    if (!res.ok) {
      if (res.status === 401 && typeof window !== "undefined") {
        // Handle unauthenticated state if needed
      }
      throw new Error(`API Error ${res.status}: ${res.statusText}`);
    }

    const data = await res.json();
    return data.data !== undefined ? data.data : data;
  } catch (error) {
    if (fallbackData !== undefined) {
      // Return fallback mock data gracefully when API is unreachable
      return fallbackData;
    }
    throw error;
  }
}
