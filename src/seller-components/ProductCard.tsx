// src/seller-components/ProductCard.tsx
import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, Text, View } from "react-native";

interface ProductCardProps {
  product: {
    id: string;
    name: string;
    price: number;
    stock: number;
    image: string;
    category: string;
    isActive: boolean;
  };
  onPress: () => void;
}

export default function ProductCard({ product, onPress }: ProductCardProps) {
  return (
    <Pressable onPress={onPress} className="bg-card rounded-2xl mb-4 p-3">
      <View className="flex-row">
        <Image
          source={{ uri: product.image }}
          className="w-20 h-20 rounded-xl"
          resizeMode="cover"
        />

        <View className="flex-1 ml-3 justify-between">
          <View>
            <Text className="text-white font-bold text-base">
              {product.name}
            </Text>
            <Text className="text-muted text-xs mt-1">{product.category}</Text>
          </View>

          <View className="flex-row justify-between items-center">
            <Text className="text-white font-bold text-lg">₹{product.price}</Text>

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
                {product.stock > 0 ? `${product.stock}` : "Out"}
              </Text>
            </View>
          </View>
        </View>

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
  );
}