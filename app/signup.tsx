import { useAuth } from "@/src/context/authContext";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Signup() {
  const { register, error, clearError } = useAuth();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();

  const handleSignup = async () => {
    // Validation
    if (!fullName || !email || !phoneNumber || !password || !confirmPassword) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    if (phoneNumber.length !== 10) {
      Alert.alert("Error", "Please enter a valid 10-digit phone number");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert("Error", "Passwords do not match");
      return;
    }

    try {
      setLoading(true);
      clearError();
      await register(fullName, email, phoneNumber, password);
      Alert.alert("Success", "Account created successfully!", [
        {
          text: "OK",
          onPress: () => router.replace("/(tabs)/home"),
        },
      ]);
    } catch (err: any) {
      Alert.alert("Registration Failed", err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-background">
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : "height"}
        keyboardVerticalOffset={insets.bottom}
        className="flex-1"
      >
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{
            paddingBottom: insets.bottom + 24,
          }}
          className="flex-1 px-6 pt-10"
        >
          {/* BACK BUTTON */}
          <Pressable onPress={() => router.back()}>
            <Text className="text-primary font-semibold text-lg">
              ← Back
            </Text>
          </Pressable>

          {/* TITLE */}
          <Text className="text-3xl font-bold text-white text-center mt-10">
            Sign Up
          </Text>
          <Text className="text-muted text-center mt-1 mb-8">
            Create your account to continue
          </Text>

          {/* FULL NAME */}
          <Text className="text-muted mb-1">Full Name</Text>
          <TextInput
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter your name"
            placeholderTextColor="#94a3b8"
            className="bg-input text-white rounded-2xl px-4 py-4 mb-5"
          />

          {/* EMAIL */}
          <Text className="text-muted mb-1">Email</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor="#94a3b8"
            keyboardType="email-address"
            autoCapitalize="none"
            className="bg-input text-white rounded-2xl px-4 py-4 mb-5"
          />

          {/* PHONE */}
          <Text className="text-muted mb-1">Phone Number</Text>
          <TextInput
            value={phoneNumber}
            onChangeText={(text) => {
              const digitsOnly = text.replace(/[^0-9]/g, "");
              if (digitsOnly.length <= 10) {
                setPhoneNumber(digitsOnly);
              }
            }}
            placeholder="Enter phone number"
            placeholderTextColor="#94a3b8"
            keyboardType="phone-pad"
            maxLength={10}
            className="bg-input text-white rounded-2xl px-4 py-4 mb-5"
          />

          {/* PASSWORD */}
          <Text className="text-muted mb-1">Password</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="••••••••"
            placeholderTextColor="#94a3b8"
            className="bg-input text-white rounded-2xl px-4 py-4 mb-5"
          />

          {/* CONFIRM PASSWORD */}
          <Text className="text-muted mb-1">Confirm Password</Text>
          <TextInput
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            secureTextEntry
            placeholder="••••••••"
            placeholderTextColor="#94a3b8"
            className="bg-input text-white rounded-2xl px-4 py-4 mb-8"
          />

          {/* SIGN UP BUTTON */}
          <Pressable 
            className="bg-primary py-4 rounded-2xl mb-6"
            onPress={handleSignup}
            disabled={loading}
          >
            {loading ? (
              <ActivityIndicator color="white" />
            ) : (
              <Text className="text-white text-center font-semibold text-lg">
                Create Account
              </Text>
            )}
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
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}