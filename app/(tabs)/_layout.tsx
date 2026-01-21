import { useCart } from "@/src/context/cartContext";
import { Ionicons } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { Text, View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

function CartBadge() {
  const { getTotalItems } = useCart();
  const count = getTotalItems();

  if (count === 0) return null;

  return (
    <View
      style={{
        position: "absolute",
        right: -6,
        top: -4,
        backgroundColor: "#EF4444",
        borderRadius: 10,
        minWidth: 18,
        height: 18,
        justifyContent: "center",
        alignItems: "center",
        paddingHorizontal: 4,
      }}
    >
      <Text style={{ color: "white", fontSize: 10, fontWeight: "bold" }}>
        {count > 99 ? "99+" : count}
      </Text>
    </View>
  );
}

export default function TabsLayout() {
  const insets = useSafeAreaInsets(); // ✅ ADD THIS

  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarStyle: {
          backgroundColor: "#2563EB",
          borderTopWidth: 0,
          height: 60 + insets.bottom, // ✅ ADD HEIGHT
          paddingBottom: insets.bottom, // ✅ ADD PADDING
          paddingTop: 8, // ✅ ADD TOP PADDING
        },
        tabBarActiveTintColor: "#ffffff",
        tabBarInactiveTintColor: "#dbeafe",
      }}
    >
      {/* HOME TAB */}
      <Tabs.Screen
        name="home"
        options={{
          title: "Home",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home-outline" size={size} color={color} />
          ),
        }}
      />

      {/* SEARCH TAB */}
      <Tabs.Screen
        name="search"
        options={{
          title: "Search",
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="search-outline" size={size} color={color} />
          ),
        }}
      />

      {/* CART TAB */}
      <Tabs.Screen
        name="cart"
        options={{
          title: "Cart",
          tabBarIcon: ({ color, size }) => (
            <View>
              <Ionicons name="cart-outline" size={size} color={color} />
              <CartBadge />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}