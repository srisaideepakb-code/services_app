import { authService } from "@/src/api/authService";
import { router, useLocalSearchParams } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function ResetPassword() {
  const { email } = useLocalSearchParams();
  const [otpCode, setOtpCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();

  const handleReset = async () => {
    setError("");

    if (!otpCode || !password || !confirmPassword) {
      setError("Please fill all fields");
      return;
    }

    if (otpCode.length !== 6) {
      setError("OTP must be 6 digits");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      await authService.resetPassword(email as string, otpCode, password);
      Alert.alert("Success", "Password reset successful", [
        {
          text: "OK",
          onPress: () => router.replace("/"),
        },
      ]);
    } catch (err: any) {
      Alert.alert(
        "Error",
        err.response?.data?.message || "Failed to reset password"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-background">
      <Pressable
        style={{ position: "absolute", top: 0, left: 0, right: 0, bottom: 0 }}
        onPress={Keyboard.dismiss}
      />

      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={insets.bottom}
        className="flex-1"
      >
        <ScrollView
          keyboardShouldPersistTaps="always"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: insets.bottom + 24,
          }}
          className="flex-1 px-6 pt-10"
        >
          {/* BACK */}
          <Pressable onPress={() => router.back()}>
            <Text className="text-primary font-semibold text-lg">← Back</Text>
          </Pressable>

          {/* TITLE */}
          <Text className="text-3xl font-bold text-white text-center mt-10">
            Reset Password
          </Text>

          <Text className="text-muted text-center mt-2 mb-10">
            Enter OTP sent to {email}
          </Text>

          {/* ERROR */}
          {error ? (
            <Text className="text-red-500 text-center mb-4">{error}</Text>
          ) : null}

          {/* OTP */}
          <Text className="text-muted mb-1">OTP Code</Text>
          <TextInput
            value={otpCode}
            onChangeText={(text) => {
              const digitsOnly = text.replace(/[^0-9]/g, "");
              if (digitsOnly.length <= 6) {
                setOtpCode(digitsOnly);
              }
            }}
            placeholder="Enter 6-digit OTP"
            placeholderTextColor="#94a3b8"
            keyboardType="number-pad"
            maxLength={6}
            className="bg-input text-white rounded-2xl px-4 py-4 mb-6"
          />

          {/* NEW PASSWORD */}
          <Text className="text-muted mb-1">New Password</Text>
          <TextInput
            secureTextEntry
            value={password}
            onChangeText={setPassword}
            placeholder="••••••••"
            placeholderTextColor="#94a3b8"
            className="bg-input text-white rounded-2xl px-4 py-4 mb-6"
          />

          {/* CONFIRM PASSWORD */}
          <Text className="text-muted mb-1">Confirm Password</Text>
          <TextInput
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="••••••••"
            placeholderTextColor="#94a3b8"
            className="bg-input text-white rounded-2xl px-4 py-4 mb-10"
          />

          {/* BUTTON */}
          <Pressable
            className="bg-primary py-4 rounded-2xl"
            onPress={handleReset}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white text-center font-semibold text-lg">
                Reset Password
              </Text>
            )}
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}