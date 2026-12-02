
const API_URL = import.meta.env.VITE_API_URL;

export async function apiFetch(endpoint, options = {}) {
    const token = localStorage.getItem("token");

    const headers = {
        "Content-Type": "application/json",
        ...options.headers
    };

    if (token) {
        headers.Authorization = `Bearer ${token}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers
    });

    if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("usuario");
        window.location.href = "/login.html";
        throw new Error("Tu sesión ha expirado.");
    }

    const contentType = response.headers.get("content-type") || "";

    const data = contentType.includes("application/json")
        ? await response.json()
        : await response.text();

    if (!response.ok) {
        const mensaje = typeof data === "object"
            ? data.message || data.mensaje || "Error en la solicitud."
            : data || "Error en la solicitud.";

        throw new Error(mensaje);
    }

    return data;
}

export const api = {
    get: (endpoint) => apiFetch(endpoint),

    post: (endpoint, body) => apiFetch(endpoint, {
        method: "POST",
        body: JSON.stringify(body)
    }),

    put: (endpoint, body) => apiFetch(endpoint, {
        method: "PUT",
        body: JSON.stringify(body)
    }),

    delete: (endpoint) => apiFetch(endpoint, {
        method: "DELETE"
    })
};
