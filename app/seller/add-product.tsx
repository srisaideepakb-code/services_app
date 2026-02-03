import { Ionicons } from "@expo/vector-icons";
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
    View,
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

export default function AddProduct() {
  const [productName, setProductName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");
  const [category, setCategory] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();

  const handleAddProduct = async () => {
    if (!productName || !price || !stock || !category) {
      Alert.alert("Error", "Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      // TODO: Add API call to create product
      Alert.alert("Success", "Product added successfully!");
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
              Add New Product
            </Text>
            <Text className="text-muted mb-8">
              Fill in the product details
            </Text>

            {/* IMAGE UPLOAD PLACEHOLDER */}
            <Pressable className="bg-card rounded-2xl h-48 items-center justify-center mb-6">
              {imageUrl ? (
                <Image
                  source={{ uri: imageUrl }}
                  className="w-full h-full rounded-2xl"
                  resizeMode="cover"
                />
              ) : (
                <View className="items-center">
                  <Ionicons name="image-outline" size={48} color="#94a3b8" />
                  <Text className="text-muted mt-2">Tap to add image</Text>
                </View>
              )}
            </Pressable>

            {/* FORM */}
            <Text className="text-muted mb-1">Product Name *</Text>
            <TextInput
              value={productName}
              onChangeText={setProductName}
              placeholder="e.g., Fresh Tomatoes"
              placeholderTextColor="#94a3b8"
              className="bg-input text-white rounded-2xl px-4 py-4 mb-4"
            />

            <Text className="text-muted mb-1">Description</Text>
            <TextInput
              value={description}
              onChangeText={setDescription}
              placeholder="Product description"
              placeholderTextColor="#94a3b8"
              multiline
              numberOfLines={3}
              textAlignVertical="top"
              className="bg-input text-white rounded-2xl px-4 py-4 mb-4"
            />

            <Text className="text-muted mb-1">Category *</Text>
            <TextInput
              value={category}
              onChangeText={setCategory}
              placeholder="e.g., Vegetables, Fruits, Dairy"
              placeholderTextColor="#94a3b8"
              className="bg-input text-white rounded-2xl px-4 py-4 mb-4"
            />

            <View className="flex-row justify-between mb-4">
              <View className="flex-1 mr-2">
                <Text className="text-muted mb-1">Price (₹) *</Text>
                <TextInput
                  value={price}
                  onChangeText={setPrice}
                  placeholder="0"
                  placeholderTextColor="#94a3b8"
                  keyboardType="numeric"
                  className="bg-input text-white rounded-2xl px-4 py-4"
                />
              </View>

              <View className="flex-1 ml-2">
                <Text className="text-muted mb-1">Stock Quantity *</Text>
                <TextInput
                  value={stock}
                  onChangeText={setStock}
                  placeholder="0"
                  placeholderTextColor="#94a3b8"
                  keyboardType="numeric"
                  className="bg-input text-white rounded-2xl px-4 py-4"
                />
              </View>
            </View>

            <Text className="text-muted mb-1">Image URL (Optional)</Text>
            <TextInput
              value={imageUrl}
              onChangeText={setImageUrl}
              placeholder="https://example.com/image.jpg"
              placeholderTextColor="#94a3b8"
              autoCapitalize="none"
              className="bg-input text-white rounded-2xl px-4 py-4 mb-8"
            />

            {/* ADD BUTTON */}
            <Pressable
              className="bg-primary py-4 rounded-2xl mb-4"
              onPress={handleAddProduct}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white text-center font-semibold text-lg">
                  Add Product
                </Text>
              )}
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}