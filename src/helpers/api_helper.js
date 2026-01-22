import axios from "axios"
import { getAccessToken } from "./jwt-token-access/accessToken";

//pass new generated access token here
const token = getAccessToken();

//apply base url for axios
const API_URL = "http://195.250.30.165/demo/api"

const axiosApi = axios.create({
  baseURL: API_URL,
})

axiosApi.defaults.headers.common["Authorization"] = token

axiosApi.interceptors.response.use(
  response => response,
  error => Promise.reject(error)
)

axiosApi.interceptors.request.use(config => {
  const token = getAccessToken();
  if (token) {
    config.headers["Authorization"] = token;
  } else {
    delete config.headers["Authorization"];
  }
  return config;
});

export async function get(url, config = {}) {
  return await axiosApi.get(url, { ...config }).then(response => response.data)
}

export async function post(url, data, config = {}) {
  return axiosApi.post(url, data, config).then(response => response.data);
}

export async function put(url, data, config = {}) {
  return axiosApi
    .put(url, data, config)
    .then(response => response.data)
}

export async function del(url, config = {}) {
  return await axiosApi
    .delete(url, { ...config })
    .then(response => response.data)
}
