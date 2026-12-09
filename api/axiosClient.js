// api/axiosClient.js
import axios from 'axios';
import queryString from 'query-string';
import { USER_TOKEN } from 'helpers/storage';
import { API_BASE_URL } from '../config/index';
import { getLanguageCodeFromLS } from "helpers/language";
// Set up default config for http requests here

// Please have a look at here `https://github.com/axios/axios#request-
// config` for the full list of configs

const axiosClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'content-type': 'application/json',
  },
  paramsSerializer: (params) => queryString.stringify(params),
});

axiosClient.interceptors.request.use(async (config) => {
  // check sever side
  if (typeof window !== 'undefined') {
      config.headers['Accept-Language'] = getLanguageCodeFromLS();
    // Handle token here ...
    const token = config?.token || USER_TOKEN.get();
    if (token && !config?.noAuth) {
      config.headers.Authorization = token;
    }
    // config formData
    if (config?.data instanceof FormData) {
      config.headers['Content-Type'] = 'multipart/form-data';
    }
  }
  return config;
});

axiosClient.interceptors.response.use(
  (response) => {
    if (Object.keys(response?.data).includes('payload')) {
      return response.data.payload;
    }

    if (response?.data) {
      return response.data;
    }

    return response;
  },
  (error) => {
    // Handle errors
    throw error;
  },
);


export const axiosContact = axios.create({
  baseURL: API_BASE_URL,
  headers: {
      'content-type': 'application/json',
  },
  paramsSerializer: (params) => queryString.stringify(params),
})


export default axiosClient;
