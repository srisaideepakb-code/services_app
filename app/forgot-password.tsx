import { authService } from "@/src/api/authService";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const sendOtp = async () => {
    if (!email) {
      Alert.alert("Error", "Please enter your email");
      return;
    }

    // Basic email validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Error", "Please enter a valid email address");
      return;
    }

    try {
      setLoading(true);
      await authService.forgotPassword(email);
      Alert.alert("Success", "OTP sent to your email", [
        {
          text: "OK",
          onPress: () => router.push({
            pathname: "/reset-password",
            params: { email }
          }),
        },
      ]);
    } catch (err: any) {
      Alert.alert(
        "Error",
        err.response?.data?.message || "Failed to send OTP"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView className="px-6 pt-10">
        {/* BACK */}
        <Pressable onPress={() => router.back()}>
          <Text className="text-primary font-semibold text-lg">← Back</Text>
        </Pressable>

        <Text className="text-3xl font-bold text-white text-center mt-10 mb-6">
          Forgot Password
        </Text>

        <Text className="text-muted text-center mb-8">
          Enter your email to receive a password reset OTP
        </Text>

        <Text className="text-muted mb-1">Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          placeholderTextColor="#94a3b8"
          keyboardType="email-address"
          autoCapitalize="none"
          className="bg-input text-white rounded-2xl px-4 py-4 mb-6"
        />

        <Pressable
          className="bg-primary py-4 rounded-2xl"
          onPress={sendOtp}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="white" />
          ) : (
            <Text className="text-white text-center font-semibold text-lg">
              Send OTP
            </Text>
          )}
        </Pressable>
      </SafeAreaView>
    </View>
  );
}