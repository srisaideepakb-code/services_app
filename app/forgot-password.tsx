import { router } from "expo-router";
import { useState } from "react";
import { Pressable, Text, TextInput, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ForgotPassword() {
  const [email, setEmail] = useState("");

  const sendOtp = () => {
    router.push("/reset-password"); // ✅ CHANGED
  };

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView className="px-6 pt-10">

        {/* BACK */}
        <Pressable onPress={() => router.back()}>
          <Text className="text-primary font-semibold text-lg">
            ← Back
          </Text>
        </Pressable>

        <Text className="text-3xl font-bold text-white text-center mt-10 mb-6">
          Forgot Password
        </Text>

        <Text className="text-muted mb-1">Email</Text>
        <TextInput
          value={email}
          onChangeText={setEmail}
          placeholder="you@example.com"
          placeholderTextColor="#94a3b8"
          className="bg-input text-white rounded-2xl px-4 py-4 mb-6"
        />

        <Pressable
          className="bg-primary py-4 rounded-2xl"
          onPress={sendOtp}
        >
          <Text className="text-white text-center font-semibold text-lg">
            Send OTP
          </Text>
        </Pressable>

      </SafeAreaView>
    </View>
  );
}
