import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { useState } from "react";
import {
    Alert,
    Image,
    Pressable,
    ScrollView,
    Text,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function MyShop() {
  const [hasShop, setHasShop] = useState(false);

  // Sample shop data
  const shop = {
    name: "Fresh Mart",
    subtitle: "Fresh Groceries & Vegetables",
    address: "123 Main Street, Hyderabad",
    phone: "9876543210",
    image: "https://picsum.photos/600/400?seed=shop",
    isActive: true,
  };

  if (!hasShop) {
    return (
      <SafeAreaView edges={["top"]} className="flex-1 bg-background">
        <View className="flex-1 justify-center items-center px-6">
          <View className="w-32 h-32 bg-card rounded-full items-center justify-center mb-6">
            <Ionicons name="storefront-outline" size={64} color="#94a3b8" />
          </View>

          <Text className="text-white text-2xl font-bold mb-2">
            No Shop Yet
          </Text>
          <Text className="text-muted text-center mb-8">
            Create your shop to start selling products
          </Text>

          <Pressable
            onPress={() => router.push("/seller/create-shop")}
            className="bg-primary py-4 px-8 rounded-2xl"
          >
            <Text className="text-white font-semibold text-lg">
              Create Shop
            </Text>
          </Pressable>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View className="px-6 pt-4 pb-2 flex-row justify-between items-center">
          <Text className="text-white text-2xl font-bold">My Shop</Text>
          <Pressable onPress={() => router.push("/seller/edit-shop")}>
            <Ionicons name="create-outline" size={24} color="#2563EB" />
          </Pressable>
        </View>

        <View className="px-6 pt-4">
          {/* SHOP IMAGE */}
          <Image
            source={{ uri: shop.image }}
            className="w-full h-48 rounded-2xl mb-4"
            resizeMode="cover"
          />

          {/* SHOP INFO */}
          <View className="bg-card rounded-2xl p-4 mb-4">
            <View className="flex-row justify-between items-start mb-3">
              <View className="flex-1">
                <Text className="text-white text-xl font-bold">
                  {shop.name}
                </Text>
                <Text className="text-muted mt-1">{shop.subtitle}</Text>
              </View>

              <View
                className={`px-3 py-1 rounded-full ${
                  shop.isActive ? "bg-green-500/20" : "bg-red-500/20"
                }`}
              >
                <Text
                  className={`font-semibold text-sm ${
                    shop.isActive ? "text-green-500" : "text-red-500"
                  }`}
                >
                  {shop.isActive ? "Active" : "Inactive"}
                </Text>
              </View>
            </View>

            <View className="border-t border-white/10 pt-3">
              <View className="flex-row items-center mb-2">
                <Ionicons name="location-outline" size={18} color="#94a3b8" />
                <Text className="text-muted ml-2 flex-1">{shop.address}</Text>
              </View>

              <View className="flex-row items-center">
                <Ionicons name="call-outline" size={18} color="#94a3b8" />
                <Text className="text-muted ml-2">{shop.phone}</Text>
              </View>
            </View>
          </View>

          {/* ACTIONS */}
          <Pressable
            onPress={() => Alert.alert("Toggle Shop Status")}
            className="bg-card py-4 rounded-2xl mb-3 border border-primary"
          >
            <Text className="text-primary text-center font-semibold text-lg">
              {shop.isActive ? "Deactivate Shop" : "Activate Shop"}
            </Text>
          </Pressable>

          <Pressable
            onPress={() => router.push("/seller/edit-shop")}
            className="bg-primary py-4 rounded-2xl"
          >
            <Text className="text-white text-center font-semibold text-lg">
              Edit Shop Details
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}