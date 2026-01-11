import { router } from "expo-router";
import {
    Pressable,
    Text,
    TextInput
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function OTP() {
  return (
    <SafeAreaView className="flex-1 bg-background px-6 pt-10">

      {/* TITLE */}
      <Text className="text-3xl font-bold text-white text-center">
        Verify OTP
      </Text>
      <Text className="text-muted text-center mt-2 mb-10">
        Enter the 6-digit code sent to your phone
      </Text>

      {/* OTP INPUT */}
      <TextInput
        placeholder="Enter OTP"
        placeholderTextColor="#94a3b8"
        keyboardType="number-pad"
        maxLength={6}
        className="bg-input text-white rounded-2xl px-4 py-4 mb-8 text-center text-2xl tracking-widest"
      />

      {/* VERIFY BUTTON */}
      <Pressable
        className="bg-primary py-4 rounded-2xl mb-6"
        onPress={() => {
          // after verification → go to home
          // router.replace("/home");
        }}
      >
        <Text className="text-white text-center font-semibold text-lg">
          Verify & Login
        </Text>
      </Pressable>

      {/* RESEND OTP */}
      <Pressable>
        <Text className="text-primary text-center font-semibold">
          Resend OTP
        </Text>
      </Pressable>

      {/* CHANGE NUMBER */}
      <Pressable onPress={() => router.back()} className="mt-6">
        <Text className="text-muted text-center">
          Change phone number
        </Text>
      </Pressable>

    </SafeAreaView>
  );
}
