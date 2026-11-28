import axios from "axios";

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

api.interceptors.request.use((config) => {
  const token = sessionStorage.getItem("noir_access");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/accounts/login/") &&
      !originalRequest.url?.includes("/accounts/refresh/")
    ) {
      originalRequest._retry = true;

      const refresh = sessionStorage.getItem("noir_refresh");

      if (refresh) {
        try {
          const response = await axios.post(
            `${import.meta.env.VITE_API_URL}/accounts/refresh/`,
            { refresh }
          );

          sessionStorage.setItem(
            "noir_access",
            response.data.access
          );

          if (response.data.refresh) {
            sessionStorage.setItem(
              "noir_refresh",
              response.data.refresh
            );
          }

          originalRequest.headers.Authorization =
            `Bearer ${response.data.access}`;

          return api(originalRequest);

        } catch {
          sessionStorage.removeItem("noir_access");
          sessionStorage.removeItem("noir_refresh");

          window.location.assign("/login");
        }
      }
    }

    return Promise.reject(error);
  }
);

export default api;