import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
    Image,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Products() {
  const [search, setSearch] = useState("");

  // Sample products data
  const products = [
    {
      id: "1",
      name: "Fresh Tomatoes",
      price: 40,
      stock: 50,
      image: "https://picsum.photos/200/200?seed=tomato",
      category: "Vegetables",
      isActive: true,
    },
    {
      id: "2",
      name: "Basmati Rice 5kg",
      price: 450,
      stock: 20,
      image: "https://picsum.photos/200/200?seed=rice",
      category: "Groceries",
      isActive: true,
    },
    {
      id: "3",
      name: "Fresh Milk 1L",
      price: 60,
      stock: 0,
      image: "https://picsum.photos/200/200?seed=milk",
      category: "Dairy",
      isActive: false,
    },
  ];

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      {/* HEADER */}
      <View className="px-6 pt-4 pb-4">
        <View className="flex-row justify-between items-center mb-4">
          <Text className="text-white text-2xl font-bold">Products</Text>
          <Pressable
            onPress={() => router.push("/seller/add-product")}
            className="bg-primary px-4 py-2 rounded-xl flex-row items-center"
          >
            <Ionicons name="add" size={20} color="white" />
            <Text className="text-white font-semibold ml-1">Add</Text>
          </Pressable>
        </View>

        {/* SEARCH */}
        <View className="flex-row bg-input rounded-2xl px-4 py-3">
          <Ionicons name="search" size={18} color="#94a3b8" />
          <TextInput
            value={search}
            onChangeText={setSearch}
            placeholder="Search products..."
            placeholderTextColor="#94a3b8"
            className="flex-1 text-white ml-3"
          />
        </View>
      </View>

      {/* PRODUCTS LIST */}
      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        {products.map((product) => (
          <Pressable
            key={product.id}
            onPress={() =>
              router.push({
                pathname: "/seller/edit-product",
                params: { id: product.id },
              })
            }
            className="bg-card rounded-2xl mb-4 p-3"
          >
            <View className="flex-row">
              {/* IMAGE */}
              <Image
                source={{ uri: product.image }}
                className="w-20 h-20 rounded-xl"
                resizeMode="cover"
              />

              {/* INFO */}
              <View className="flex-1 ml-3 justify-between">
                <View>
                  <Text className="text-white font-bold text-base">
                    {product.name}
                  </Text>
                  <Text className="text-muted text-xs mt-1">
                    {product.category}
                  </Text>
                </View>

                <View className="flex-row justify-between items-center">
                  <Text className="text-white font-bold text-lg">
                    ₹{product.price}
                  </Text>

                  <View className="flex-row items-center">
                    <Ionicons
                      name="cube-outline"
                      size={14}
                      color={product.stock > 0 ? "#10b981" : "#ef4444"}
                    />
                    <Text
                      className={`ml-1 text-sm font-semibold ${
                        product.stock > 0 ? "text-green-500" : "text-red-500"
                      }`}
                    >
                      {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
                    </Text>
                  </View>
                </View>
              </View>

              {/* STATUS & EDIT */}
              <View className="ml-2 justify-between items-end">
                <View
                  className={`px-2 py-1 rounded-full ${
                    product.isActive ? "bg-green-500/20" : "bg-red-500/20"
                  }`}
                >
                  <Text
                    className={`text-xs font-semibold ${
                      product.isActive ? "text-green-500" : "text-red-500"
                    }`}
                  >
                    {product.isActive ? "Active" : "Inactive"}
                  </Text>
                </View>

                <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
              </View>
            </View>
          </Pressable>
        ))}

        <View className="h-20" />
      </ScrollView>
    </SafeAreaView>
  );
}