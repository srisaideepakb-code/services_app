import { authService } from "@/src/api/authService";
import { useAuth } from "@/src/context/authContext";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  Text,
  TextInput,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OTP() {
  const { phoneNumber } = useLocalSearchParams<{ phoneNumber: string }>();
  const { loginWithPhone } = useAuth();
  const [otpCode, setOtpCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);

  const handleVerifyOtp = async () => {
    if (!otpCode || otpCode.length !== 6) {
      Alert.alert("Error", "Please enter a valid 6-digit OTP");
      return;
    }

    try {
      setLoading(true);
      await loginWithPhone(phoneNumber!, otpCode);
      router.replace("/(tabs)/home");
    } catch (err: any) {
      Alert.alert("Verification Failed", err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    try {
      setResending(true);
      await authService.sendPhoneOtp(phoneNumber!);
      Alert.alert("Success", "OTP sent successfully");
    } catch (err: any) {
      Alert.alert("Error", err.response?.data?.message || "Failed to send OTP");
    } finally {
      setResending(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background px-6 pt-10">
      {/* TITLE */}
      <Text className="text-3xl font-bold text-white text-center">
        Verify OTP
      </Text>
      <Text className="text-muted text-center mt-2 mb-10">
        Enter the 6-digit code sent to {phoneNumber}
      </Text>

      {/* OTP INPUT */}
      <TextInput
        value={otpCode}
        onChangeText={(text) => {
          const digitsOnly = text.replace(/[^0-9]/g, "");
          if (digitsOnly.length <= 6) {
            setOtpCode(digitsOnly);
          }
        }}
        placeholder="Enter OTP"
        placeholderTextColor="#94a3b8"
        keyboardType="number-pad"
        maxLength={6}
        className="bg-input text-white rounded-2xl px-4 py-4 mb-8 text-center text-2xl tracking-widest"
      />

      {/* VERIFY BUTTON */}
      <Pressable
        className="bg-primary py-4 rounded-2xl mb-6"
        onPress={handleVerifyOtp}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="white" />
        ) : (
          <Text className="text-white text-center font-semibold text-lg">
            Verify & Login
          </Text>
        )}
      </Pressable>

      {/* RESEND OTP */}
      <Pressable onPress={handleResendOtp} disabled={resending}>
        {resending ? (
          <ActivityIndicator color="#2563EB" />
        ) : (
          <Text className="text-primary text-center font-semibold">
            Resend OTP
          </Text>
        )}
      </Pressable>

      {/* CHANGE NUMBER */}
      <Pressable onPress={() => router.back()} className="mt-6">
        <Text className="text-muted text-center">Change phone number</Text>
      </Pressable>
    </SafeAreaView>
  );
}