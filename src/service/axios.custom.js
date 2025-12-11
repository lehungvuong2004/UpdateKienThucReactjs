import axios from "axios";
// Set config defaults when creating the instance
const instance = axios.create({
    baseURL: import.meta.env.VITE_BACKEND_URL, // http://localhost:8080/
});

// Alter defaults after instance has been created
//instance.defaults.headers.common["Authorization"] = AUTH_TOKEN;
export default instance;
// instance.interceptors.request.use(
