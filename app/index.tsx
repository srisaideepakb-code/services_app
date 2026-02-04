import { useAuth } from "@/src/context/authContext";
import { router } from "expo-router";
import { useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Keyboard,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

export default function Index() {
  const { login, loginWithPhone } = useAuth();
  const [userType, setUserType] = useState<"user" | "seller">("user");
  const [usePhone, setUsePhone] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();

  // ------------------------
  // EMAIL LOGIN WITH ROLE CHECK
  // ------------------------
  const handleEmailLogin = async () => {
    if (!email || !password) {
      Alert.alert("Error", "Please fill all fields");
      return;
    }

    setLoading(true);
    try {
      const expectedRole = userType === "seller" ? "SELLER" : "USER";

      const response = await login(email, password, expectedRole);

      // Navigate based on role
      if (response.user.role === "SELLER") {
        router.replace("/(seller-tabs)/dashboard");
      } else {
        router.replace("/(tabs)/home");
      }
    } catch (error: any) {
      Alert.alert("Login Failed", error.message);
    } finally {
      setLoading(false);
    }
  };

  // ------------------------
  // PHONE LOGIN (ONLY USER)
  // ------------------------
  const handlePhoneLogin = async () => {
    if (!phone || phone.length !== 10) {
      Alert.alert("Error", "Please enter a valid 10-digit phone number");
      return;
    }

    setLoading(true);
    try {
      const authService = await import("@/src/api/authService");
      await authService.authService.sendPhoneOtp(phone);

      Alert.alert("Success", "OTP sent to your phone");
      router.push({
        pathname: "/otp",
        params: { phoneNumber: phone },
      });
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
      <View className="flex-1 bg-background">
        {/* USER/SELLER TOGGLE */}
        <View className="bg-background pt-14 px-6 pb-4">
          <View className="flex-row bg-card rounded-2xl p-1">
            <Pressable
              onPress={() => {
                setUserType("user");
                setUsePhone(false);
              }}
              className={`flex-1 py-3 rounded-xl ${
                userType === "user" ? "bg-primary" : "bg-transparent"
              }`}
            >
              <Text
                className={`text-center font-semibold text-base ${
                  userType === "user" ? "text-white" : "text-muted"
                }`}
              >
                👤 User
              </Text>
            </Pressable>

            <Pressable
              onPress={() => {
                setUserType("seller");
                setUsePhone(false);
              }}
              className={`flex-1 py-3 rounded-xl ${
                userType === "seller" ? "bg-primary" : "bg-transparent"
              }`}
            >
              <Text
                className={`text-center font-semibold text-base ${
                  userType === "seller" ? "text-white" : "text-muted"
                }`}
              >
                🏪 Seller
              </Text>
            </Pressable>
          </View>
        </View>

        {/* IMAGE */}
        <View className="bg-white pt-4">
          <Image
            source={require("../assets/images/delivery.png")}
            resizeMode="contain"
            className="w-full h-80"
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
            className="flex-1 bg-background rounded-t-[48px] -mt-14 px-10 pt-8"
          >
            {/* TITLE */}
            <Text className="text-3xl font-bold text-white text-center">
              {userType === "seller" ? "Seller Login" : "Login"}
            </Text>

            <Text className="text-muted text-center mt-1 mb-6">
              {usePhone
                ? "Enter your phone number to continue"
                : `Enter your ${userType} credentials`}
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
                      Login as {userType === "seller" ? "Seller" : "User"}
                    </Text>
                  )}
                </Pressable>
              </>
            )}

            {/* PHONE LOGIN - Only Users */}
            {usePhone && userType === "user" && (
              <>
                <Text className="text-muted mb-1">Phone Number</Text>
                <TextInput
                  value={phone}
                  onChangeText={(text) => {
                    const digitsOnly = text.replace(/[^0-9]/g, "");
                    if (digitsOnly.length <= 10) setPhone(digitsOnly);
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
              </>
            )}

            {/* TOGGLE LOGIN - Only Users */}
            {userType === "user" && (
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
            )}

            {/* SIGN UP */}
            <View className="flex-row justify-center mb-4">
              <Text className="text-muted mr-1">
                New {userType === "seller" ? "seller" : "user"}?
              </Text>
              <Pressable
                onPress={() =>
                  router.push({
                    pathname: "/signup",
                    params: { userType },
                  })
                }
              >
                <Text className="text-primary font-semibold">Sign up</Text>
              </Pressable>
            </View>

            {/* SKIP BUTTON - Only for Users */}
            {userType === "user" && (
              <Pressable
                onPress={() => router.replace("/(tabs)/home")}
                className="mt-2"
              >
                <Text className="text-muted text-center underline">
                  Skip for now
                </Text>
              </Pressable>
            )}
          </ScrollView>
        </KeyboardAvoidingView>
      </View>
    </TouchableWithoutFeedback>
  );
}
