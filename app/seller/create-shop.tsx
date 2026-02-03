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
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

export default function CreateShop() {
  const [shopName, setShopName] = useState("");
  const [subtitle, setSubtitle] = useState("");
  const [address, setAddress] = useState("");
  const [phone, setPhone] = useState("");
  const [category, setCategory] = useState("");
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();

  const handleCreateShop = async () => {
    if (!shopName || !subtitle || !address || !phone) {
      Alert.alert("Error", "Please fill all required fields");
      return;
    }

    if (phone.length !== 10) {
      Alert.alert("Error", "Phone number must be 10 digits");
      return;
    }

    setLoading(true);
    try {
      // TODO: Add API call to create shop
      Alert.alert("Success", "Shop created successfully!");
      router.replace("/(seller-tabs)/my-shop");
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <View className="flex-1 bg-background">
      <SafeAreaView edges={["top"]} className="flex-1">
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
            className="flex-1 px-6 pt-4"
          >
            {/* HEADER */}
            <View className="flex-row items-center mb-6">
              <Pressable onPress={() => router.back()}>
                <Text className="text-primary font-semibold text-lg">
                  ← Back
                </Text>
              </Pressable>
            </View>

            <Text className="text-3xl font-bold text-white mb-2">
              Create Your Shop
            </Text>
            <Text className="text-muted mb-8">
              Fill in the details to set up your shop
            </Text>

            {/* FORM */}
            <Text className="text-muted mb-1">Shop Name *</Text>
            <TextInput
              value={shopName}
              onChangeText={setShopName}
              placeholder="e.g., Fresh Mart"
              placeholderTextColor="#94a3b8"
              className="bg-input text-white rounded-2xl px-4 py-4 mb-4"
            />

            <Text className="text-muted mb-1">Subtitle *</Text>
            <TextInput
              value={subtitle}
              onChangeText={setSubtitle}
              placeholder="e.g., Fresh Groceries & Vegetables"
              placeholderTextColor="#94a3b8"
              className="bg-input text-white rounded-2xl px-4 py-4 mb-4"
            />

            <Text className="text-muted mb-1">Category *</Text>
            <TextInput
              value={category}
              onChangeText={setCategory}
              placeholder="e.g., Groceries, Food, Pharmacy"
              placeholderTextColor="#94a3b8"
              className="bg-input text-white rounded-2xl px-4 py-4 mb-4"
            />

            <Text className="text-muted mb-1">Address *</Text>
            <TextInput
              value={address}
              onChangeText={setAddress}
              placeholder="Enter shop address"
              placeholderTextColor="#94a3b8"
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              className="bg-input text-white rounded-2xl px-4 py-4 mb-4"
            />

            <Text className="text-muted mb-1">Phone Number *</Text>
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
              className="bg-input text-white rounded-2xl px-4 py-4 mb-8"
            />

            {/* CREATE BUTTON */}
            <Pressable
              className="bg-primary py-4 rounded-2xl"
              onPress={handleCreateShop}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white text-center font-semibold text-lg">
                  Create Shop
                </Text>
              )}
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}