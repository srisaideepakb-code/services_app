import { useCart } from "@/src/context/cartContext";
import { Ionicons } from "@expo/vector-icons";
import { useEffect, useState } from "react";
import { Image, Pressable, Text, View } from "react-native";

interface ItemCardProps {
  item: {
    id: string;
    name: string;
    price: number;
    image: string;
    description?: string;
  };
  shopName?: string;
}

export default function ItemCard({ item, shopName }: ItemCardProps) {
  const { items, addItem, updateQuantity } = useCart();
  const [quantity, setQuantity] = useState(0);

  // Sync with cart
  useEffect(() => {
    const cartItem = items.find(i => i.id === item.id);
    setQuantity(cartItem?.quantity || 0);
  }, [items, item.id]);

  const increaseQuantity = () => {
    const newQuantity = quantity + 1;
    if (quantity === 0) {
      addItem({ ...item, shopName });
    } else {
      updateQuantity(item.id, newQuantity);
    }
  };

  const decreaseQuantity = () => {
    if (quantity > 0) {
      updateQuantity(item.id, quantity - 1);
    }
  };

  return (
    <View className="bg-card rounded-2xl mb-4 p-3">
      <View className="flex-row">
        {/* IMAGE */}
        <Image
          source={{ uri: item.image }}
          style={{
            width: 100,
            height: 100,
            borderRadius: 14,
          }}
          resizeMode="cover"
        />

        {/* CONTENT */}
        <View className="flex-1 justify-between ml-3 pr-4">
          {/* NAME & DESCRIPTION */}
          <View>
            <Text
              className="text-white text-base font-bold"
              numberOfLines={1}
            >
              {item.name}
            </Text>

            {item.description && (
              <Text
                className="text-muted text-xs mt-1"
                numberOfLines={2}
              >
                {item.description}
              </Text>
            )}
          </View>

          {/* PRICE & ACTION */}
          <View className="flex-row items-center justify-between">
            <Text className="text-white text-lg font-bold">
              ₹{item.price}
            </Text>

            {/* ACTION BUTTONS */}
            <View
              style={{
                width: 96,
                height: 36,
                justifyContent: "center",
                alignItems: "center",
                marginRight: 14,
              }}
            >
              {quantity === 0 ? (
                <Pressable
                  onPress={increaseQuantity}
                  className="bg-primary rounded-full w-full h-full items-center justify-center"
                >
                  <Text className="text-white font-semibold text-sm">
                    ADD
                  </Text>
                </Pressable>
              ) : (
                <View className="flex-row items-center bg-primary rounded-full w-full h-full justify-between px-2">
                  <Pressable onPress={decreaseQuantity}>
                    <Ionicons name="remove" size={16} color="white" />
                  </Pressable>

                  <Text className="text-white font-semibold text-sm">
                    {quantity}
                  </Text>

                  <Pressable onPress={increaseQuantity}>
                    <Ionicons name="add" size={16} color="white" />
                  </Pressable>
                </View>
              )}
            </View>
          </View>
        </View>
      </View>
    </View>
  );
}