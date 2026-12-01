import axios from 'axios';

// In Docker, nginx serves the app and proxies API paths to Spring Boot.
// During local CRA development, keep using the API on port 8080.
const serverBaseUrl = process.env.REACT_APP_API_BASE_URL || "http://localhost:8080";

const api = axios.create({
  baseURL: serverBaseUrl
});

export default api;
