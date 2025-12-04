import axios from "axios";

const api = axios.create({
    baseURL : `${import.meta.env.VITE_BACKEND_URL}`, // backend url
    withCredentials : true, // important for sending cookies (auth)
});

export default api;