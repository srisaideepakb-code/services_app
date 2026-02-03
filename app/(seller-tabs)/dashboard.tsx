import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SellerDashboard() {
  const stats = {
    totalOrders: 45,
    pendingOrders: 8,
    totalProducts: 23,
    totalRevenue: 45000,
  };

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View className="px-6 pt-4 pb-6">
          <View className="flex-row justify-between items-center mb-6">
            <View>
              <Text className="text-white text-2xl font-bold">Dashboard</Text>
              <Text className="text-muted mt-1">Welcome back, Seller!</Text>
            </View>

            <Pressable
              onPress={() => router.push("/(seller-tabs)/profile")}
              className="w-10 h-10 bg-input rounded-full items-center justify-center"
            >
              <Ionicons name="person-outline" size={22} color="white" />
            </Pressable>
          </View>

          {/* STATS GRID */}
          <View className="flex-row flex-wrap justify-between">
            {/* Total Orders */}
            <View className="w-[48%] bg-card rounded-2xl p-4 mb-4">
              <View className="bg-blue-500/20 w-12 h-12 rounded-full items-center justify-center mb-3">
                <Ionicons name="receipt-outline" size={24} color="#3b82f6" />
              </View>
              <Text className="text-white text-2xl font-bold">
                {stats.totalOrders}
              </Text>
              <Text className="text-muted mt-1">Total Orders</Text>
            </View>

            {/* Pending Orders */}
            <View className="w-[48%] bg-card rounded-2xl p-4 mb-4">
              <View className="bg-yellow-500/20 w-12 h-12 rounded-full items-center justify-center mb-3">
                <Ionicons name="time-outline" size={24} color="#eab308" />
              </View>
              <Text className="text-white text-2xl font-bold">
                {stats.pendingOrders}
              </Text>
              <Text className="text-muted mt-1">Pending</Text>
            </View>

            {/* Total Products */}
            <View className="w-[48%] bg-card rounded-2xl p-4 mb-4">
              <View className="bg-purple-500/20 w-12 h-12 rounded-full items-center justify-center mb-3">
                <Ionicons name="cube-outline" size={24} color="#a855f7" />
              </View>
              <Text className="text-white text-2xl font-bold">
                {stats.totalProducts}
              </Text>
              <Text className="text-muted mt-1">Products</Text>
            </View>

            {/* Total Revenue */}
            <View className="w-[48%] bg-card rounded-2xl p-4 mb-4">
              <View className="bg-green-500/20 w-12 h-12 rounded-full items-center justify-center mb-3">
                <Ionicons name="cash-outline" size={24} color="#10b981" />
              </View>
              <Text className="text-white text-2xl font-bold">
                ₹{stats.totalRevenue}
              </Text>
              <Text className="text-muted mt-1">Revenue</Text>
            </View>
          </View>

          {/* QUICK ACTIONS */}
          <Text className="text-white text-xl font-bold mt-4 mb-4">
            Quick Actions
          </Text>

          <Pressable
            onPress={() => router.push("/seller/add-product")}
            className="bg-primary py-4 rounded-2xl mb-3"
          >
            <Text className="text-white text-center font-semibold text-lg">
              ➕ Add New Product
            </Text>
          </Pressable>

          <Pressable
            onPress={() => router.push("/(seller-tabs)/orders")}
            className="bg-card py-4 rounded-2xl border border-primary"
          >
            <Text className="text-primary text-center font-semibold text-lg">
              📦 View Orders
            </Text>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}