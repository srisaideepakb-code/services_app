import { router } from "expo-router";
import {
    Pressable,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Signup() {
  return (
    <View className="flex-1 bg-background">

      {/* TOP SPACING */}
      <SafeAreaView edges={["top"]} className="px-6 pt-6">
        <Pressable onPress={() => router.back()}>
          <Text className="text-primary font-semibold text-lg">
            ← Back
          </Text>
        </Pressable>
      </SafeAreaView>

      {/* SIGN UP FORM */}
      <SafeAreaView
        edges={["bottom"]}
        className="flex-1 px-6 pt-10"
      >
        <Text className="text-3xl font-bold text-white text-center">
          Sign Up
        </Text>
        <Text className="text-muted text-center mt-1 mb-8">
          Create your account to continue
        </Text>

        {/* NAME */}
        <Text className="text-muted mb-1">Full Name</Text>
        <TextInput
          placeholder="Enter your name"
          placeholderTextColor="#94a3b8"
          className="bg-input text-white rounded-2xl px-4 py-4 mb-5"
        />

        {/* EMAIL */}
        <Text className="text-muted mb-1">Email</Text>
        <TextInput
          placeholder="you@example.com"
          placeholderTextColor="#94a3b8"
          keyboardType="email-address"
          autoCapitalize="none"
          className="bg-input text-white rounded-2xl px-4 py-4 mb-5"
        />

        {/* PHONE */}
        <Text className="text-muted mb-1">Phone Number</Text>
        <TextInput
          placeholder="Enter phone number"
          placeholderTextColor="#94a3b8"
          keyboardType="phone-pad"
          className="bg-input text-white rounded-2xl px-4 py-4 mb-8"
        />

        {/* SIGN UP BUTTON */}
        <Pressable className="bg-primary py-4 rounded-2xl mb-6">
          <Text className="text-white text-center font-semibold text-lg">
            Create Account
          </Text>
        </Pressable>

        {/* LOGIN LINK */}
        <View className="flex-row justify-center">
          <Text className="text-muted mr-1">
            Already have an account?
          </Text>
          <Pressable onPress={() => router.replace("/")}>
            <Text className="text-primary font-semibold">
              Login
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    </View>
  );
}
