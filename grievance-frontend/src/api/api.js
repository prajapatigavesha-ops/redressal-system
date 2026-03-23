const API_BASE = (import.meta.env.VITE_API_URL || "http://localhost:5000") + "/api";

export const apiRequest = async (url, method = "GET", body) => {
  const token = localStorage.getItem("token");

  const options = {
    method,
    headers: {
      ...(body && { "Content-Type": "application/json" }),
      ...(token && { Authorization: "Bearer " + token })
    }
  };

  if (body) {
    options.body = JSON.stringify(body);
  }

  const res = await fetch(API_BASE + url, options);

  let data = null;
  try {
    data = await res.json();
  } catch {
    data = null;
  }

  if (!res.ok) {
    const msg = data?.message || `Request failed with status ${res.status}`;
    console.error("API error:", msg, "for", url);
    throw new Error(msg);
  }

  console.log("API success:", url, data);
  return data;
};
