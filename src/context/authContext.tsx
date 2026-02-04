// src/context/authContext.tsx
import * as SecureStore from 'expo-secure-store';
import React, { createContext, ReactNode, useContext, useEffect, useState } from 'react';
import { AuthResponse, authService } from '../api/authService';

interface User {
  id: number;
  fullName: string;
  email: string;
  phoneNumber: string;
  role: string;
  isEmailVerified: boolean;
  isPhoneVerified: boolean;
  businessName?: string;
  businessAddress?: string;
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (
    email: string,
    password: string,
    expectedRole?: "USER" | "SELLER" | "ADMIN"
  ) => Promise<AuthResponse>;
  register: (
    fullName: string,
    email: string,
    phoneNumber: string,
    password: string,
    role?: string,
    businessName?: string,
    businessAddress?: string
  ) => Promise<void>;
  loginWithPhone: (phoneNumber: string, otpCode: string) => Promise<void>;
  logout: () => Promise<void>;
  error: string | null;
  clearError: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    try {
      console.log('📂 Loading user from storage...');
      const userJson = await SecureStore.getItemAsync('user');
      const token = await SecureStore.getItemAsync('accessToken');

      if (userJson && token) {
        const userData = JSON.parse(userJson);
        setUser(userData);
        console.log('✅ User loaded:', userData.email, 'Role:', userData.role);
      } else {
        console.log('ℹ️ No user found in storage');
      }
    } catch (err) {
      console.error('❌ Error loading user:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const saveAuthData = async (data: AuthResponse) => {
    try {
      console.log('💾 Saving auth data...');
      await SecureStore.setItemAsync('accessToken', data.accessToken);
      await SecureStore.setItemAsync('refreshToken', data.refreshToken);
      await SecureStore.setItemAsync('user', JSON.stringify(data.user));
      setUser(data.user);
      console.log('✅ Auth data saved successfully');
      console.log('👤 User role:', data.user.role);
    } catch (err) {
      console.error('❌ Error saving auth data:', err);
      throw err;
    }
  };

  // UPDATED LOGIN WITH ROLE CHECK
  const login = async (
    email: string,
    password: string,
    expectedRole?: "USER" | "SELLER" | "ADMIN"
  ): Promise<AuthResponse> => {
    try {
      setError(null);
      console.log('🔐 Attempting login for:', email);

      const response = await authService.login({ email, password });
      console.log('✅ Login successful');
      console.log('👤 User role:', response.user.role);

      // Role validation
      if (expectedRole && response.user.role !== expectedRole) {
        const msg = `No ${expectedRole.toLowerCase()} account found with these credentials`;
        console.warn('⚠️ Role mismatch:', msg);
        throw new Error(msg);
      }

      await saveAuthData(response);
      return response;
    } catch (err: any) {
      console.error('❌ Login failed:', err);
      console.error('Error details:', err.response?.data);

      const message =
        err.message ||
        err.response?.data?.message ||
        'Login failed. Please check your connection and try again.';
      setError(message);
      throw new Error(message);
    }
  };

  // ... rest of your code unchanged (register, loginWithPhone, logout, clearError)

  const register = async (
    fullName: string,
    email: string,
    phoneNumber: string,
    password: string,
    role?: string,
    businessName?: string,
    businessAddress?: string
  ) => {
    try {
      setError(null);
      console.log('🔐 Attempting registration for:', email);
      console.log('👤 Role:', role);

      const response = await authService.register({
        fullName,
        email,
        phoneNumber,
        password,
        role,
        businessName,
        businessAddress,
      });
      console.log('✅ Registration successful');
      console.log('👤 User role:', response.user.role);

      await saveAuthData(response);
    } catch (err: any) {
      console.error('❌ Registration failed:', err);
      console.error('Error details:', err.response?.data);

      const message =
        err.response?.data?.message ||
        err.response?.data?.errors?.email ||
        err.response?.data?.errors?.phoneNumber ||
        err.message ||
        'Registration failed. Please try again.';
      setError(message);
      throw new Error(message);
    }
  };

  const loginWithPhone = async (phoneNumber: string, otpCode: string) => {
    try {
      setError(null);
      console.log('📱 Attempting phone login for:', phoneNumber);

      const response = await authService.verifyPhoneOtp(phoneNumber, otpCode);
      console.log('✅ Phone login successful');

      await saveAuthData(response);
    } catch (err: any) {
      console.error('❌ Phone login failed:', err);
      console.error('Error details:', err.response?.data);

      const message =
        err.response?.data?.message ||
        err.message ||
        'OTP verification failed. Please try again.';
      setError(message);
      throw new Error(message);
    }
  };

  const logout = async () => {
    try {
      console.log('🚪 Logging out...');
      await SecureStore.deleteItemAsync('accessToken');
      await SecureStore.deleteItemAsync('refreshToken');
      await SecureStore.deleteItemAsync('user');
      setUser(null);
      console.log('✅ Logout successful');
    } catch (err) {
      console.error('❌ Error logging out:', err);
    }
  };

  const clearError = () => {
    setError(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        register,
        loginWithPhone,
        logout,
        error,
        clearError,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
