import { useAuth } from "@/src/context/authContext";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Index() {
  const { login, error, clearError } = useAuth();
  const [usePhone, setUsePhone] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();

  const handleEmailLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill in all fields");
      return;
    }

    try {
      setLoading(true);
      clearError();
      await login(email, password);
      router.replace("/(tabs)/home");
    } catch (err: any) {
      Alert.alert("Login Failed", err.message);
    } finally {
      setLoading(false);
    }
  };

  const handlePhoneLogin = () => {
    if (!phone || phone.length !== 10) {
      Alert.alert("Error", "Please enter a valid 10-digit phone number");
      return;
    }
    router.push({
      pathname: "/otp",
      params: { phoneNumber: phone }
    });
  };

  return (
    <View className="flex-1 bg-background">
      {/* IMAGE */}
      <View className="bg-white pt-10">
        <Image
          source={require("../assets/images/delivery.png")}
          resizeMode="contain"
          className="w-full h-96"
        />
      </View>

      {/* FORM */}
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
          className="flex-1 bg-background rounded-t-[48px] -mt-16 px-10 pt-10"
        >
          {/* TITLE */}
          <Text className="text-3xl font-bold text-white text-center">
            Login
          </Text>

          <Text className="text-muted text-center mt-1 mb-8">
            {usePhone
              ? "Enter your phone number to continue"
              : "Enter your credentials to continue"}
          </Text>

          {/* EMAIL LOGIN */}
          {!usePhone && (
            <>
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

              <Text className="text-muted mb-1">Password</Text>
              <TextInput
                value={password}
                onChangeText={setPassword}
                secureTextEntry
                placeholder="••••••••"
                placeholderTextColor="#94a3b8"
                className="bg-input text-white rounded-2xl px-4 py-4 mb-2"
              />

              <Pressable
                className="self-end mb-6"
                onPress={() => router.push("/forgot-password")}
              >
                <Text className="text-primary font-semibold">
                  Forgot password?
                </Text>
              </Pressable>

              <Pressable 
                className="bg-primary py-4 rounded-2xl mb-6"
                onPress={handleEmailLogin}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="white" />
                ) : (
                  <Text className="text-white text-center font-semibold text-lg">
                    Login
                  </Text>
                )}
              </Pressable>
            </>
          )}

          {/* PHONE LOGIN */}
          {usePhone && (
            <>
              <Text className="text-muted mb-1">Phone Number</Text>
              <TextInput
                value={phone}
                onChangeText={(text) => {
                  const digitsOnly = text.replace(/[^0-9]/g, "");
                  if (digitsOnly.length <= 10) {
                    setPhone(digitsOnly);
                  }
                }}
                placeholder="Enter phone number"
                placeholderTextColor="#94a3b8"
                keyboardType="phone-pad"
                maxLength={10}
                className="bg-input text-white rounded-2xl px-4 py-4 mb-6"
              />

              <Pressable
                className="bg-primary py-4 rounded-2xl mb-6"
                onPress={handlePhoneLogin}
              >
                <Text className="text-white text-center font-semibold text-lg">
                  Send OTP
                </Text>
              </Pressable>
            </>
          )}

          {/* TOGGLE LOGIN */}
          <Pressable
            onPress={() => setUsePhone(!usePhone)}
            className="mb-6"
          >
            <Text className="text-primary text-center font-semibold text-lg">
              {usePhone
                ? "Login with Email & Password"
                : "Login with Phone & OTP"}
            </Text>
          </Pressable>

          {/* SIGN UP */}
          <View className="flex-row justify-center">
            <Text className="text-muted mr-1">New user?</Text>
            <Pressable onPress={() => router.push("/signup")}>
              <Text className="text-primary font-semibold">
                Sign up
              </Text>
            </Pressable>
          </View>

          {/* SKIP BUTTON */}
          <Pressable
            onPress={() => router.replace("/(tabs)/home")}
            className="mt-6"
          >
            <Text className="text-muted text-center underline">
              Skip for now
            </Text>
          </Pressable>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}