import { useAuth } from "@/src/context/authContext";
import { router, useLocalSearchParams } from "expo-router";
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
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

export default function Signup() {
  const params = useLocalSearchParams<{ userType?: string }>();
  const { register } = useAuth();
  
  const [userType, setUserType] = useState<"user" | "seller">(
    (params.userType as "user" | "seller") || "user"
  );
  
  // Common fields
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [password, setPassword] = useState("");
  
  // Seller specific fields
  const [businessName, setBusinessName] = useState("");
  const [businessAddress, setBusinessAddress] = useState("");
  
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();

  const handleSignup = async () => {
    // Validation
    if (!fullName || !email || !phoneNumber || !password) {
      Alert.alert("Error", "Please fill all required fields");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      Alert.alert("Error", "Please enter a valid email address");
      return;
    }

    if (phoneNumber.length !== 10) {
      Alert.alert("Error", "Phone number must be 10 digits");
      return;
    }

    if (password.length < 6) {
      Alert.alert("Error", "Password must be at least 6 characters");
      return;
    }

    if (userType === "seller" && (!businessName || !businessAddress)) {
      Alert.alert("Error", "Please fill all business details");
      return;
    }

    setLoading(true);
    try {
      // Call the register function from authContext
      await register(
        fullName,
        email,
        phoneNumber,
        password,
        userType.toUpperCase(), // "USER" or "SELLER"
        userType === "seller" ? businessName : undefined,
        userType === "seller" ? businessAddress : undefined
      );

      Alert.alert("Success", `${userType} account created successfully!`);
      
      // Navigate to appropriate screen
      if (userType === "seller") {
        router.replace("/(seller-tabs)/dashboard");
      } else {
        router.replace("/(tabs)/home");
      }
    } catch (error: any) {
      Alert.alert("Signup Failed", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-background">
      {/* HEADER */}
      <SafeAreaView edges={["top"]} className="bg-background">
        <View className="px-6 pt-6 pb-4">
          <Pressable onPress={() => router.back()}>
            <Text className="text-primary font-semibold text-lg">← Back</Text>
          </Pressable>

          {/* USER/SELLER TOGGLE */}
          <View className="flex-row bg-card rounded-2xl p-1 mt-4">
            <Pressable
              onPress={() => setUserType("user")}
              className={`flex-1 py-3 rounded-xl ${
                userType === "user" ? "bg-primary" : "bg-transparent"
              }`}
            >
              <Text
                className={`text-center font-semibold ${
                  userType === "user" ? "text-white" : "text-muted"
                }`}
              >
                👤 User
              </Text>
            </Pressable>

            <Pressable
              onPress={() => setUserType("seller")}
              className={`flex-1 py-3 rounded-xl ${
                userType === "seller" ? "bg-primary" : "bg-transparent"
              }`}
            >
              <Text
                className={`text-center font-semibold ${
                  userType === "seller" ? "text-white" : "text-muted"
                }`}
              >
                🏪 Seller
              </Text>
            </Pressable>
          </View>
        </View>
      </SafeAreaView>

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
          className="flex-1 px-6"
        >
          {/* TITLE */}
          <Text className="text-3xl font-bold text-white text-center mb-2">
            {userType === "seller" ? "Seller Sign Up" : "Sign Up"}
          </Text>
          <Text className="text-muted text-center mb-6">
            Create your {userType} account
          </Text>

          {/* COMMON FIELDS */}
          <Text className="text-muted mb-1">Full Name *</Text>
          <TextInput
            value={fullName}
            onChangeText={setFullName}
            placeholder="Enter your name"
            placeholderTextColor="#94a3b8"
            className="bg-input text-white rounded-2xl px-4 py-4 mb-4"
          />

          <Text className="text-muted mb-1">Email *</Text>
          <TextInput
            value={email}
            onChangeText={setEmail}
            placeholder="you@example.com"
            placeholderTextColor="#94a3b8"
            keyboardType="email-address"
            autoCapitalize="none"
            className="bg-input text-white rounded-2xl px-4 py-4 mb-4"
          />

          <Text className="text-muted mb-1">Phone Number *</Text>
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
            className="bg-input text-white rounded-2xl px-4 py-4 mb-4"
          />

          <Text className="text-muted mb-1">Password *</Text>
          <TextInput
            value={password}
            onChangeText={setPassword}
            secureTextEntry
            placeholder="Minimum 6 characters"
            placeholderTextColor="#94a3b8"
            className="bg-input text-white rounded-2xl px-4 py-4 mb-6"
          />

          {/* SELLER SPECIFIC FIELDS */}
          {userType === "seller" && (
            <>
              <View className="border-t border-white/10 pt-6 mb-6">
                <Text className="text-white text-xl font-bold mb-4">
                  Business Details
                </Text>

                <Text className="text-muted mb-1">Business Name *</Text>
                <TextInput
                  value={businessName}
                  onChangeText={setBusinessName}
                  placeholder="Enter your business name"
                  placeholderTextColor="#94a3b8"
                  className="bg-input text-white rounded-2xl px-4 py-4 mb-4"
                />

                <Text className="text-muted mb-1">Business Address *</Text>
                <TextInput
                  value={businessAddress}
                  onChangeText={setBusinessAddress}
                  placeholder="Enter your business address"
                  placeholderTextColor="#94a3b8"
                  multiline
                  numberOfLines={3}
                  textAlignVertical="top"
                  className="bg-input text-white rounded-2xl px-4 py-4 mb-6"
                />
              </View>
            </>
          )}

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
                Create {userType === "seller" ? "Seller" : "User"} Account
              </Text>
            )}
          </Pressable>

          {/* LOGIN LINK */}
          <View className="flex-row justify-center">
            <Text className="text-muted mr-1">Already have an account?</Text>
            <Pressable onPress={() => router.replace("/")}>
              <Text className="text-primary font-semibold">Login</Text>
            </Pressable>
          </View>
        </ScrollView>
      </KeyboardAvoidingView>
    </View>
  );
}