import { router } from "expo-router";
import { useState } from "react";
import {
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
  const [usePhone, setUsePhone] = useState(false);
  const [phone, setPhone] = useState("");
  const insets = useSafeAreaInsets();

  return (
    <TouchableWithoutFeedback onPress={Keyboard.dismiss} accessible={false}>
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
                  placeholder="you@example.com"
                  placeholderTextColor="#94a3b8"
                  keyboardType="email-address"
                  autoCapitalize="none"
                  className="bg-input text-white rounded-2xl px-4 py-4 mb-5"
                />

                <Text className="text-muted mb-1">Password</Text>
                <TextInput
                  secureTextEntry
                  placeholder="•••••••"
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

                <Pressable className="bg-primary py-4 rounded-2xl mb-6">
                  <Text className="text-white text-center font-semibold text-lg">
                    Login
                  </Text>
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
                  onPress={() => router.push("/otp")}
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
    </TouchableWithoutFeedback>
  );
}
