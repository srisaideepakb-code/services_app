import { Ionicons } from "@expo/vector-icons";
import { Image, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useCart } from "../../src/context/cartContext";

export default function Cart() {
  const { items, updateQuantity, clearCart, getTotalPrice } = useCart();

  const increaseQuantity = (id: string, currentQuantity: number) => {
    updateQuantity(id, currentQuantity + 1);
  };

  const decreaseQuantity = (id: string, currentQuantity: number) => {
    updateQuantity(id, currentQuantity - 1);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      {/* HEADER */}
      <View className="px-6 pt-4 pb-2 flex-row justify-between items-center">
        <Text className="text-white text-2xl font-bold">Your Cart</Text>
        {items.length > 0 && (
          <Pressable onPress={clearCart}>
            <Text className="text-red-500 font-semibold">Clear All</Text>
          </Pressable>
        )}
      </View>

      {items.length === 0 ? (
        // EMPTY CART
        <View className="flex-1 justify-center items-center px-6">
          <Ionicons name="cart-outline" size={80} color="#475569" />
          <Text className="text-white text-xl font-bold mt-4">
            Your cart is empty
          </Text>
          <Text className="text-muted text-center mt-2">
            Add items from shops to get started
          </Text>
        </View>
      ) : (
        <View className="flex-1">
          {/* CART ITEMS */}
          <ScrollView className="flex-1 px-6" showsVerticalScrollIndicator={false}>
            {items.map((item) => (
              <View key={item.id} className="bg-card rounded-2xl mb-4 p-3">
                <View className="flex-row">
                  {/* IMAGE */}
                  <Image
                    source={{ uri: item.image }}
                    style={{
                      width: 80,
                      height: 80,
                      borderRadius: 12,
                    }}
                    resizeMode="cover"
                  />

                  {/* CONTENT */}
                  <View className="flex-1 ml-3 justify-between">
                    {/* NAME & SHOP */}
                    <View>
                      <Text className="text-white text-base font-bold" numberOfLines={1}>
                        {item.name}
                      </Text>
                      {item.shopName && (
                        <Text className="text-muted text-xs mt-1">
                          {item.shopName}
                        </Text>
                      )}
                    </View>

                    {/* PRICE & QUANTITY */}
                    <View className="flex-row items-center justify-between">
                      <Text className="text-white text-lg font-bold">
                        ₹{item.price * item.quantity}
                      </Text>

                      {/* QUANTITY CONTROLS */}
                      <View className="flex-row items-center bg-primary rounded-full px-2 py-1">
                        <Pressable 
                          onPress={() => decreaseQuantity(item.id, item.quantity)}
                          style={{ padding: 4 }}
                        >
                          <Ionicons name="remove" size={16} color="white" />
                        </Pressable>

                        <Text className="text-white font-semibold text-sm mx-3">
                          {item.quantity}
                        </Text>

                        <Pressable 
                          onPress={() => increaseQuantity(item.id, item.quantity)}
                          style={{ padding: 4 }}
                        >
                          <Ionicons name="add" size={16} color="white" />
                        </Pressable>
                      </View>
                    </View>
                  </View>
                </View>
              </View>
            ))}

            <View className="h-32" />
          </ScrollView>

          {/* CHECKOUT BAR */}
          <View 
            style={{
              backgroundColor: "#1e293b",
              borderTopWidth: 1,
              borderTopColor: "rgba(255,255,255,0.1)",
            }}
            className="px-6 py-4"
          >
            {/* TOTAL */}
            <View className="flex-row justify-between items-center mb-3">
              <Text className="text-muted text-base">Total Amount</Text>
              <Text className="text-white text-2xl font-bold">
                ₹{getTotalPrice()}
              </Text>
            </View>

            {/* CHECKOUT BUTTON */}
            <Pressable className="bg-primary py-4 rounded-2xl">
              <Text className="text-white text-center font-semibold text-lg">
                Proceed to Checkout
              </Text>
            </Pressable>
          </View>
        </View>
      )}
    </SafeAreaView>
  );
}