import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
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

export default function EditProduct() {
  const { id } = useLocalSearchParams<{ id: string }>();
  
  // Sample existing product data
  const [productName, setProductName] = useState("Fresh Tomatoes");
  const [description, setDescription] = useState("Fresh red tomatoes");
  const [price, setPrice] = useState("40");
  const [stock, setStock] = useState("50");
  const [category, setCategory] = useState("Vegetables");
  const [imageUrl, setImageUrl] = useState("https://picsum.photos/200/200?seed=tomato");
  const [isActive, setIsActive] = useState(true);
  const [loading, setLoading] = useState(false);
  const insets = useSafeAreaInsets();

  const handleUpdateProduct = async () => {
    if (!productName || !price || !stock || !category) {
      Alert.alert("Error", "Please fill all required fields");
      return;
    }

    setLoading(true);
    try {
      // TODO: Add API call to update product
      Alert.alert("Success", "Product updated successfully!");
      router.back();
    } catch (error: any) {
      Alert.alert("Error", error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteProduct = () => {
    Alert.alert(
      "Delete Product",
      "Are you sure you want to delete this product?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: async () => {
            // TODO: Add API call to delete product
            Alert.alert("Success", "Product deleted");
            router.back();
          },
        },
      ]
    );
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
            <View className="flex-row items-center justify-between mb-6">
              <Pressable onPress={() => router.back()}>
                <Text className="text-primary font-semibold text-lg">
                  ← Back
                </Text>
              </Pressable>

              <Pressable onPress={handleDeleteProduct}>
                <Ionicons name="trash-outline" size={24} color="#ef4444" />
              </Pressable>
            </View>

            <Text className="text-3xl font-bold text-white mb-2">
              Edit Product
            </Text>
            <Text className="text-muted mb-8">Update product details</Text>

            {/* IMAGE */}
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
                  <Text className="text-muted mt-2">Tap to change image</Text>
                </View>
              )}
            </Pressable>

            {/* STATUS TOGGLE */}
            <View className="flex-row items-center justify-between bg-card rounded-2xl px-4 py-4 mb-6">
              <Text className="text-white font-semibold">Product Active</Text>
              <Pressable
                onPress={() => setIsActive(!isActive)}
                className={`w-14 h-8 rounded-full justify-center ${
                  isActive ? "bg-green-500" : "bg-gray-600"
                }`}
              >
                <View
                  className={`w-6 h-6 rounded-full bg-white ${
                    isActive ? "self-end mr-1" : "self-start ml-1"
                  }`}
                />
              </Pressable>
            </View>

            {/* FORM */}
            <Text className="text-muted mb-1">Product Name *</Text>
            <TextInput
              value={productName}
              onChangeText={setProductName}
              placeholder="Product name"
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
              placeholder="Category"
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

            <Text className="text-muted mb-1">Image URL</Text>
            <TextInput
              value={imageUrl}
              onChangeText={setImageUrl}
              placeholder="https://example.com/image.jpg"
              placeholderTextColor="#94a3b8"
              autoCapitalize="none"
              className="bg-input text-white rounded-2xl px-4 py-4 mb-8"
            />

            {/* UPDATE BUTTON */}
            <Pressable
              className="bg-primary py-4 rounded-2xl"
              onPress={handleUpdateProduct}
              disabled={loading}
            >
              {loading ? (
                <ActivityIndicator color="white" />
              ) : (
                <Text className="text-white text-center font-semibold text-lg">
                  Update Product
                </Text>
              )}
            </Pressable>
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </View>
  );
}