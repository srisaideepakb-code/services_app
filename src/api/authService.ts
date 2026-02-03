// src/api/authService.ts
import { api } from './config';

// ============================================
// TYPE DEFINITIONS
// ============================================

export interface RegisterRequest {
  fullName: string;
  email: string;
  phoneNumber: string;
  password: string;
  role?: string; // "USER" or "SELLER"
  businessName?: string; // Required for sellers
  businessAddress?: string; // Required for sellers
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface AuthResponse {
  accessToken: string;
  refreshToken: string;
  user: {
    id: number;
    fullName: string;
    email: string;
    phoneNumber: string;
    role: string;
    isEmailVerified: boolean;
    isPhoneVerified: boolean;
    businessName?: string;
    businessAddress?: string;
  };
}

export interface OtpResponse {
  message: string;
  success: boolean;
}

// ============================================
// AUTH SERVICE
// ============================================

export const authService = {
  /**
   * Register a new user or seller
   */
  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    try {
      console.log('🔐 Registering user:', data.email);
      console.log('👤 Role:', data.role || 'USER');
      
      if (data.role === 'SELLER') {
        console.log('🏪 Business Name:', data.businessName);
      }
      
      const response = await api.post('/auth/register', data);
      console.log('✅ Registration successful');
      console.log('📋 User data:', response.data.user);
      return response.data;
    } catch (error) {
      console.error('❌ Registration failed:', error);
      throw error;
    }
  },

  /**
   * Login with email and password
   */
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    try {
      console.log('🔐 Logging in user:', data.email);
      const response = await api.post('/auth/login', data);
      console.log('✅ Login successful');
      console.log('👤 User role:', response.data.user.role);
      return response.data;
    } catch (error) {
      console.error('❌ Login failed:', error);
      throw error;
    }
  },

  /**
   * Send OTP to phone number
   */
  sendPhoneOtp: async (phoneNumber: string): Promise<OtpResponse> => {
    try {
      console.log('📱 Sending OTP to:', phoneNumber);
      const response = await api.post('/auth/send-phone-otp', { phoneNumber });
      console.log('✅ OTP sent successfully');
      return response.data;
    } catch (error) {
      console.error('❌ Failed to send OTP:', error);
      throw error;
    }
  },

  /**
   * Verify phone OTP and login/register
   */
  verifyPhoneOtp: async (identifier: string, otpCode: string): Promise<AuthResponse> => {
    try {
      console.log('🔢 Verifying OTP for:', identifier);
      const response = await api.post('/auth/verify-phone-otp', { 
        identifier, 
        otpCode 
      });
      console.log('✅ OTP verified successfully');
      return response.data;
    } catch (error) {
      console.error('❌ OTP verification failed:', error);
      throw error;
    }
  },

  /**
   * Send password reset OTP to email
   */
  forgotPassword: async (email: string): Promise<OtpResponse> => {
    try {
      console.log('📧 Sending password reset OTP to:', email);
      const response = await api.post('/auth/forgot-password', { email });
      console.log('✅ Password reset OTP sent');
      return response.data;
    } catch (error) {
      console.error('❌ Failed to send password reset OTP:', error);
      throw error;
    }
  },

  /**
   * Reset password with OTP
   */
  resetPassword: async (
    email: string, 
    otpCode: string, 
    newPassword: string
  ): Promise<{ message: string }> => {
    try {
      console.log('🔑 Resetting password for:', email);
      const response = await api.post('/auth/reset-password', {
        email,
        otpCode,
        newPassword,
      });
      console.log('✅ Password reset successful');
      return response.data;
    } catch (error) {
      console.error('❌ Password reset failed:', error);
      throw error;
    }
  },

  /**
   * Refresh access token
   */
  refreshToken: async (refreshToken: string): Promise<AuthResponse> => {
    try {
      console.log('🔄 Refreshing token...');
      const response = await api.post('/auth/refresh-token', { refreshToken });
      console.log('✅ Token refreshed');
      return response.data;
    } catch (error) {
      console.error('❌ Token refresh failed:', error);
      throw error;
    }
  },
};