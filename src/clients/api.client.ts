import axios from 'axios';
     import { API_CONFIG } from '../config/api.config';

     export const apiClient = axios.create({
       baseURL: API_CONFIG.BASE_URL,
       timeout: 10000,
       headers: { 
        'Content-Type': 'application/json',
        'x-api-key': API_CONFIG.API_KEY,
      },
     });
