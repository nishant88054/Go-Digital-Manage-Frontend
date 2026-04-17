  import axios from "axios";

  // const API_BASE_URL = "https://go-digital-manage.onrender.com/api";

  // const API_BASE_URL = "http://localhost:5000/api";
  const API_BASE_URL = import.meta.env.VITE_API_BASE_URL;

  /** 
   * A reusable function to make authenticated API requests.
   * It's exported so other service files can import and use it.
   */
  export const makeAuthenticatedRequest = async (
    method,
    endpoint,
    paramsOrData = {}
  ) => {
    const authToken = localStorage.getItem("authToken");
    if (!authToken) {
      // Redirect to login or show an error
      throw new Error("Authentication token not found.");
    }

    const url = `${API_BASE_URL}${endpoint}`;
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${authToken}`,
    };

    try {
      const config = { method, url, headers };
      if (method.toLowerCase() === "get") {
        config.params = paramsOrData;
      } else {
        config.data = paramsOrData;
      }
      const response = await axios(config);
      
      // Auto-extract paginated arrays for backwards compatibility across ALL hooks
      if (response.data && response.data.data !== undefined && Array.isArray(response.data.data)) {
        const dataArray = response.data.data;
        // Keep pagination metadata accessible for infinite loaders
        dataArray.pagination = response.data.pagination;
        return dataArray;
      }
      
      return response.data;
    } catch (error) {
      console.error(
        `API Error on ${method.toUpperCase()} ${url}:`,
        error.response?.data || error.message
      );
      throw new Error(error.response?.data?.message || "An API error occurred.");
    }
  };
