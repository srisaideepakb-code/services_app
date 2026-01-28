// src/api/config.ts
import axios from 'axios';
import * as SecureStore from 'expo-secure-store';

// ⚠️ IMPORTANT: Add the port number (usually 8080 for Spring Boot)
// Change this to match your backend
export const API_BASE_URL = 'http://192.168.0.121:8080/api';

// 📝 Alternative URLs based on your setup:
// ============================================
// Physical Android Device: http://YOUR_LOCAL_IP:8080/api (replace YOUR_LOCAL_IP with your computer's IP)
// Android Emulator:        http://10.0.2.2:8080/api (10.0.2.2 maps to host machine)
// iOS Simulator:           http://localhost:8080/api
// Expo Go (any device):    http://YOUR_LOCAL_IP:8080/api
// Production:              https://your-domain.com/api

console.log('🌐 API Base URL:', API_BASE_URL);

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 15000, // 15 seconds timeout
});

// ============================================
// REQUEST INTERCEPTOR - Add token and logging
// ============================================
api.interceptors.request.use(
  async (config) => {
    // Log the request
    console.log('🔵 API Request:', config.method?.toUpperCase(), config.url);
    console.log('📦 Request Data:', config.data);
    
    // Add authorization token if available
    const token = await SecureStore.getItemAsync('accessToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
      console.log('🔑 Token added to request');
    }
    
    return config;
  },
  (error) => {
    console.error('🔴 Request Interceptor Error:', error);
    return Promise.reject(error);
  }
);

// ============================================
// RESPONSE INTERCEPTOR - Handle responses and refresh tokens
// ============================================
api.interceptors.response.use(
  (response) => {
    // Log successful response
    console.log('🟢 API Response:', response.status, response.config.url);
    console.log('📨 Response Data:', response.data);
    return response;
  },
  async (error) => {
    // Log error details
    console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    console.error('🔴 API ERROR DETAILS:');
    console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    
    if (error.response) {
      // Server responded with error status
      console.error('❌ Status:', error.response.status);
      console.error('❌ Status Text:', error.response.statusText);
      console.error('❌ Error Data:', JSON.stringify(error.response.data, null, 2));
      console.error('❌ URL:', error.config?.url);
      
      // Common HTTP status codes
      switch (error.response.status) {
        case 400:
          console.error('💡 Bad Request - Check your request data');
          break;
        case 401:
          console.error('💡 Unauthorized - Invalid credentials or token expired');
          break;
        case 403:
          console.error('💡 Forbidden - Access denied');
          break;
        case 404:
          console.error('💡 Not Found - Endpoint does not exist');
          break;
        case 500:
          console.error('💡 Server Error - Check backend logs');
          break;
      }
    } else if (error.request) {
      // Request was made but no response received
      console.error('❌ No Response Received');
      console.error('❌ Error Message:', error.message);
      console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
      console.error('💡 TROUBLESHOOTING:');
      console.error('   1. Check if backend is running');
      console.error('   2. Verify URL:', API_BASE_URL);
      console.error('   3. Check if port is correct (usually :8080)');
      console.error('   4. Verify network connection');
      console.error('   5. Check firewall settings');
      console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
    } else {
      // Something else happened
      console.error('❌ Error:', error.message);
    }
    console.error('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');

    const originalRequest = error.config;

    // Handle token refresh on 401 Unauthorized
    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        console.log('🔄 Attempting to refresh token...');
        const refreshToken = await SecureStore.getItemAsync('refreshToken');
        
        if (refreshToken) {
          const response = await axios.post(`${API_BASE_URL}/auth/refresh-token`, {
            refreshToken,
          });

          const { accessToken, refreshToken: newRefreshToken } = response.data;

          // Save new tokens
          await SecureStore.setItemAsync('accessToken', accessToken);
          await SecureStore.setItemAsync('refreshToken', newRefreshToken);

          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${accessToken}`;
          console.log('✅ Token refreshed, retrying request...');
          return api(originalRequest);
        } else {
          console.error('❌ No refresh token available');
        }
      } catch (refreshError) {
        console.error('❌ Token refresh failed:', refreshError);
        
        // Clear all auth data
        await SecureStore.deleteItemAsync('accessToken');
        await SecureStore.deleteItemAsync('refreshToken');
        await SecureStore.deleteItemAsync('user');
        
        console.log('🚪 User logged out due to token refresh failure');
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);