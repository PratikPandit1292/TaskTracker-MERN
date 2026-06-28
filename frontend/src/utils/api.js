const BASE = import.meta.env.VITE_API_URL || "/api";

function getToken() {
  const user = JSON.parse(localStorage.getItem("tasktracker_user"));

  return user?.token;
}

async function request(method, path, body) {
  const token = getToken();

  const opts = {
    method,
    headers: {
      "Content-Type": "application/json",
    },
  };

  if (token) {
    opts.headers.Authorization = `Bearer ${token}`;
  }

  if (body !== undefined) {
    opts.body = JSON.stringify(body);
  }

  const res = await fetch(`${BASE}${path}`, opts);

  const data = await res.json();

  if (!res.ok) {
    throw new Error(data.error || data.message || "Request Failed");
  }

  return data;
}

export const api = {
  getTasks: (params = {}) => {
    const q = new URLSearchParams(
      Object.fromEntries(Object.entries(params).filter(([, v]) => v))
    ).toString();

    return request("GET", `/tasks${q ? "?" + q : ""}`);
  },

  getTask: (id) => request("GET", `/tasks/${id}`),

  createTask: (data) => request("POST", "/tasks", data),

  updateTask: (id, data) =>
    request("PUT", `/tasks/${id}`, data),

  updateStatus: (id, status) =>
    request("PATCH", `/tasks/${id}/status`, {
      status,
    }),

  deleteTask: (id) =>
    request("DELETE", `/tasks/${id}`),
};