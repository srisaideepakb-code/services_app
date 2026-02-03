import { Ionicons } from "@expo/vector-icons";
import { router, useLocalSearchParams } from "expo-router";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function ViewProduct() {
  const { id } = useLocalSearchParams<{ id: string }>();

  // Sample product data
  const product = {
    id: "1",
    name: "Fresh Tomatoes",
    description: "Fresh red tomatoes from local farms",
    price: 40,
    stock: 50,
    category: "Vegetables",
    image: "https://picsum.photos/400/300?seed=tomato",
    isActive: true,
  };

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View className="px-6 pt-4 pb-4 flex-row justify-between items-center">
          <Pressable onPress={() => router.back()}>
            <Ionicons name="arrow-back" size={24} color="white" />
          </Pressable>

          <Pressable
            onPress={() =>
              router.push({
                pathname: "/seller/edit-product",
                params: { id: product.id },
              })
            }
          >
            <Ionicons name="create-outline" size={24} color="#2563EB" />
          </Pressable>
        </View>

        {/* PRODUCT IMAGE */}
        <Image
          source={{ uri: product.image }}
          className="w-full h-80"
          resizeMode="cover"
        />

        {/* PRODUCT INFO */}
        <View className="px-6 pt-6">
          <View className="flex-row justify-between items-start mb-4">
            <View className="flex-1">
              <Text className="text-white text-2xl font-bold">
                {product.name}
              </Text>
              <Text className="text-muted mt-1">{product.category}</Text>
            </View>

            <View
              className={`px-3 py-1 rounded-full ${
                product.isActive ? "bg-green-500/20" : "bg-red-500/20"
              }`}
            >
              <Text
                className={`font-semibold ${
                  product.isActive ? "text-green-500" : "text-red-500"
                }`}
              >
                {product.isActive ? "Active" : "Inactive"}
              </Text>
            </View>
          </View>

          {/* PRICE & STOCK */}
          <View className="bg-card rounded-2xl p-4 mb-4">
            <View className="flex-row justify-between mb-3">
              <Text className="text-muted">Price</Text>
              <Text className="text-white text-xl font-bold">₹{product.price}</Text>
            </View>

            <View className="flex-row justify-between">
              <Text className="text-muted">Stock Available</Text>
              <Text className="text-white font-semibold">
                {product.stock} units
              </Text>
            </View>
          </View>

          {/* DESCRIPTION */}
          {product.description && (
            <View className="bg-card rounded-2xl p-4 mb-4">
              <Text className="text-white font-bold mb-2">Description</Text>
              <Text className="text-muted">{product.description}</Text>
            </View>
          )}

          {/* ACTIONS */}
          <Pressable
            onPress={() =>
              router.push({
                pathname: "/seller/edit-product",
                params: { id: product.id },
              })
            }
            className="bg-primary py-4 rounded-2xl"
          >
            <Text className="text-white text-center font-semibold text-lg">
              Edit Product
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}