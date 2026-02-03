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

export default function EditShop() {
  // Sample existing shop data
  const [shopName, setShopName] = useState("Fresh Mart");
  const [subtitle, setSubtitle] = useState("Fresh Groceries & Vegetables");
  const [address, setAddress] = useState("123 Main Street, Hyderabad");
  const [phone, setPhone] = useState("9876543210");
  const [category, setCategory] = useState("Groceries");
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();

  const handleUpdateShop = async () => {
    if (!shopName || !subtitle || !address || !phone) {
      Alert.alert("Error", "Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      // TODO: Add API call to update shop
      Alert.alert("Success", "Shop updated successfully!");
      router.back();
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
              Edit Shop Details
            </Text>
            <Text className="text-muted mb-8">Update your shop information</Text>

            {/* FORM */}
            <Text className="text-muted mb-1">Shop Name *</Text>
            <TextInput
              value={shopName}
              onChangeText={setShopName}
              placeholder="Shop name"
              placeholderTextColor="#94a3b8"
              className="bg-input text-white rounded-2xl px-4 py-4 mb-4"
            />

            <Text className="text-muted mb-1">Subtitle *</Text>
            <TextInput
              value={subtitle}
              onChangeText={setSubtitle}
              placeholder="Shop subtitle"
              placeholderTextColor="#94a3b8"
              className="bg-input text-white rounded-2xl px-4 py-4 mb-4"
            />

            <Text className="text-muted mb-1">Category *</Text>
            <TextInput
              value={category}
              onChangeText={setCategory}
              placeholder="Category"
              placeholderTextColor="#94a3b8"
              className="bg-input text-white rounded-2xl px-4 py-4 mb-4"
            />

            <Text className="text-muted mb-1">Address *</Text>
            <TextInput
              value={address}
              onChangeText={setAddress}
              placeholder="Shop address"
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
              placeholder="Phone number"
              placeholderTextColor="#94a3b8"
              keyboardType="phone-pad"
              maxLength={10}
              className="bg-input text-white rounded-2xl px-4 py-4 mb-8"
            />

            {/* UPDATE BUTTON */}
            <Pressable
              className="bg-primary py-4 rounded-2xl"
              onPress={handleUpdateShop}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white text-center font-semibold text-lg">
                  Update Shop
                </Text>
              )}
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}