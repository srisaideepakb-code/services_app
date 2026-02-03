import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Orders() {
  const [filter, setFilter] = useState<"all" | "pending" | "completed">("all");

  const orders = [
    {
      id: "ORD001",
      customerName: "John Doe",
      items: 3,
      total: 450,
      status: "pending",
      date: "2026-01-28",
    },
    {
      id: "ORD002",
      customerName: "Jane Smith",
      items: 5,
      total: 780,
      status: "completed",
      date: "2026-01-27",
    },
    {
      id: "ORD003",
      customerName: "Mike Johnson",
      items: 2,
      total: 320,
      status: "pending",
      date: "2026-01-28",
    },
  ];

  const filteredOrders = orders.filter((order) =>
    filter === "all" ? true : order.status === filter
  );

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      {/* HEADER */}
      <View className="px-6 pt-4 pb-4">
        <Text className="text-white text-2xl font-bold mb-4">Orders</Text>

        {/* FILTER TABS */}
        <View className="flex-row bg-card rounded-2xl p-1">
          <Pressable
            onPress={() => setFilter("all")}
            className={`flex-1 py-2 rounded-xl ${
              filter === "all" ? "bg-primary" : "bg-transparent"
            }`}
          >
            <Text
              className={`text-center font-semibold ${
                filter === "all" ? "text-white" : "text-muted"
              }`}
            >
              All
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setFilter("pending")}
            className={`flex-1 py-2 rounded-xl ${
              filter === "pending" ? "bg-primary" : "bg-transparent"
            }`}
          >
            <Text
              className={`text-center font-semibold ${
                filter === "pending" ? "text-white" : "text-muted"
              }`}
            >
              Pending
            </Text>
          </Pressable>

          <Pressable
            onPress={() => setFilter("completed")}
            className={`flex-1 py-2 rounded-xl ${
              filter === "completed" ? "bg-primary" : "bg-transparent"
            }`}
          >
            <Text
              className={`text-center font-semibold ${
                filter === "completed" ? "text-white" : "text-muted"
              }`}
            >
              Completed
            </Text>
          </Pressable>
        </View>
      </View>

      {/* ORDERS LIST */}
      <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
        {filteredOrders.map((order) => (
          <View key={order.id} className="bg-card rounded-2xl p-4 mb-4">
            <View className="flex-row justify-between items-start mb-3">
              <View>
                <Text className="text-white font-bold text-lg">
                  #{order.id}
                </Text>
                <Text className="text-muted text-sm mt-1">
                  {order.customerName}
                </Text>
              </View>

              <View
                className={`px-3 py-1 rounded-full ${
                  order.status === "pending"
                    ? "bg-yellow-500/20"
                    : "bg-green-500/20"
                }`}
              >
                <Text
                  className={`font-semibold text-sm capitalize ${
                    order.status === "pending"
                      ? "text-yellow-500"
                      : "text-green-500"
                  }`}
                >
                  {order.status}
                </Text>
              </View>
            </View>

            <View className="border-t border-white/10 pt-3">
              <View className="flex-row justify-between mb-2">
                <Text className="text-muted">Items</Text>
                <Text className="text-white font-semibold">
                  {order.items} items
                </Text>
              </View>

              <View className="flex-row justify-between mb-2">
                <Text className="text-muted">Total</Text>
                <Text className="text-white font-bold text-lg">
                  ₹{order.total}
                </Text>
              </View>

              <View className="flex-row justify-between">
                <Text className="text-muted">Date</Text>
                <Text className="text-white">{order.date}</Text>
              </View>
            </View>

            {order.status === "pending" && (
              <Pressable className="bg-primary py-3 rounded-xl mt-4">
                <Text className="text-white text-center font-semibold">
                  Mark as Completed
                </Text>
              </Pressable>
            )}
          </View>
        ))}

        {filteredOrders.length === 0 && (
          <View className="flex-1 justify-center items-center py-20">
            <Ionicons name="receipt-outline" size={64} color="#475569" />
            <Text className="text-muted text-center mt-4">
              No {filter !== "all" ? filter : ""} orders
            </Text>
          </View>
        )}

        <View className="h-20" />
      </ScrollView>
    </SafeAreaView>
  );
}