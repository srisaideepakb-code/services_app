// src/seller-components/OrderCard.tsx
import { Pressable, Text, View } from "react-native";

interface OrderCardProps {
  order: {
    id: string;
    customerName: string;
    items: number;
    total: number;
    status: string;
    date: string;
  };
  onPress?: () => void;
  onMarkComplete?: () => void;
}

export default function OrderCard({ order, onPress, onMarkComplete }: OrderCardProps) {
  return (
    <Pressable onPress={onPress} className="bg-card rounded-2xl p-4 mb-4">
      <View className="flex-row justify-between items-start mb-3">
        <View>
          <Text className="text-white font-bold text-lg">#{order.id}</Text>
          <Text className="text-muted text-sm mt-1">{order.customerName}</Text>
        </View>

        <View
          className={`px-3 py-1 rounded-full ${
            order.status === "pending" ? "bg-yellow-500/20" : "bg-green-500/20"
          }`}
        >
          <Text
            className={`font-semibold text-sm capitalize ${
              order.status === "pending" ? "text-yellow-500" : "text-green-500"
            }`}
          >
            {order.status}
          </Text>
        </View>
      </View>

      <View className="border-t border-white/10 pt-3">
        <View className="flex-row justify-between mb-2">
          <Text className="text-muted">Items</Text>
          <Text className="text-white font-semibold">{order.items} items</Text>
        </View>

        <View className="flex-row justify-between mb-2">
          <Text className="text-muted">Total</Text>
          <Text className="text-white font-bold text-lg">₹{order.total}</Text>
        </View>

        <View className="flex-row justify-between">
          <Text className="text-muted">Date</Text>
          <Text className="text-white">{order.date}</Text>
        </View>
      </View>

      {order.status === "pending" && onMarkComplete && (
        <Pressable
          onPress={onMarkComplete}
          className="bg-primary py-3 rounded-xl mt-4"
        >
          <Text className="text-white text-center font-semibold">
            Mark as Completed
          </Text>
        </Pressable>
      )}
    </Pressable>
  );
}