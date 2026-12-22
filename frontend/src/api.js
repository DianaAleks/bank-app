// axios definition for calling our api's

import axios from 'axios';

// instance of axios with the base URL
const api = axios.create({
  baseURL: "http://localhost:8000",
});

// export the Axios instance
export default api;