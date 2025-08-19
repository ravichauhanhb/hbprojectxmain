import axios, {
  AxiosInstance,
  AxiosError,
  InternalAxiosRequestConfig,
  AxiosResponse,
} from "axios";
import { setCsrfToken, getCsrfToken } from "../../store/userStore";

// Track CSRF token refresh to prevent race conditions
let csrfTokenPromise: Promise<string> | null = null;

/**
 * Get CSRF token from API with race condition prevention
 */
async function getCsrfTokenResponse(): Promise<string> {
  // If a token request is already in progress, return that promise
  if (csrfTokenPromise) {
    return csrfTokenPromise;
  }

  try {
    csrfTokenPromise = (async () => {
      const baseUrl: string =
        typeof process.env.REACT_APP_API_BASE_URL === "string"
          ? process.env.REACT_APP_API_BASE_URL
          : "http://localhost:5000/api";
      
      const response = await axios.get(`${baseUrl}/auth/csrf-token`, {
        withCredentials: true,
        // Don't use the axios instance to avoid infinite loops
        baseURL: ''
      });

      const csrfToken = response?.data?.csrf_token?.trim() || '';
      
      if (!csrfToken) {
        throw new Error('Invalid CSRF token received from server');
      }

      setCsrfToken(csrfToken);
      return csrfToken;
    })();

    return await csrfTokenPromise;
  } catch (error) {
    console.error("Error fetching CSRF token:", error);
    throw error;
  } finally {
    // Reset the promise so we can retry on the next request if needed
    csrfTokenPromise = null;
  }
}

/**
 * Get CSRF token from store or fetch a new one if not available
 */
async function getCsrfTokenTxt(): Promise<string> {
  const storedToken = getCsrfToken();
  return storedToken || getCsrfTokenResponse();
}

const api: AxiosInstance = axios.create({
  baseURL:
    typeof process.env.REACT_APP_API_BASE_URL === "string"
      ? process.env.REACT_APP_API_BASE_URL
      : "http://localhost:5000/api",
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000,
});

// Request interceptor to add auth token and CSRF token
api.interceptors.request.use(
  async (config: InternalAxiosRequestConfig) => {
    // Skip CSRF token for token refresh and CSRF token endpoints
    const skipCSRFToken = [
      '/auth/csrf-token',
      '/auth/refresh-token',
    ].some(path => config.url?.includes(path));

    // Add JWT token if available
    const token = localStorage.getItem("token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Add CSRF token if required
    if (!skipCSRFToken) {
      try {
        const csrfToken = await getCsrfTokenTxt();
        config.headers["X-CSRF-TOKEN"] = csrfToken;
      } catch (error) {
        console.error('Failed to get CSRF token:', error);
        // Don't block the request, let it proceed and handle the error in the response interceptor
      }
    }

    return config;
  },
  (error: AxiosError) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle errors
api.interceptors.response.use(
  (response: AxiosResponse) => {
    // Clear any stored CSRF token if the response includes a new one
    const newCsrfToken = response.headers['x-csrf-token'] || response.data?.csrf_token;
    if (newCsrfToken) {
      setCsrfToken(newCsrfToken);
    }
    return response;
  },
  async (error: AxiosError) => {
    const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };
    const respData: any = error.response?.data;
    
    // Check if this is a CSRF error
    const isCsrfError = error.response?.status === 403 || 
      (error.response?.status === 500 && 
       typeof respData?.message === 'string' && 
       respData.message.toLowerCase().includes('csrf'));

    // If it's a CSRF error and we haven't already retried
    if (isCsrfError && originalRequest && !originalRequest._retry) {
      originalRequest._retry = true;
      
      try {
        // Get a new CSRF token
        const csrfToken = await getCsrfTokenResponse();
        
        // Update the original request with the new token
        if (originalRequest.headers) {
          originalRequest.headers["X-CSRF-TOKEN"] = csrfToken;
          // Retry the original request
          return api(originalRequest);
        }
      } catch (csrfError) {
        console.error("Failed to refresh CSRF token:", csrfError);
        // If we can't get a new CSRF token, redirect to login or show an error
        if (typeof window !== 'undefined') {
          window.location.href = '/login?error=session_expired';
        }
      }
    }

    // Handle other types of errors
    if (error.response) {
      const errorMessage =
        respData?.message || error.response.statusText || "An error occurred";
      const apiError = new Error(errorMessage);
      (apiError as any).response = error.response;
      return Promise.reject(apiError);
    } else if (error.request) {
      return Promise.reject(new Error("No response received from server"));
    }
    
    return Promise.reject(error);
  }
);

export default api;
