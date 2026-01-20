import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Image,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

/* -------------------- DATA -------------------- */

const CATEGORIES = [
  { id: "food", title: "Food", icon: "fast-food-outline" },
  { id: "grocery", title: "Groceries", icon: "cart-outline" },
  { id: "shops", title: "Local Shops", icon: "storefront-outline" },
  { id: "pharmacy", title: "Pharmacy", icon: "medkit-outline" },
];

const SHOPS: Record<
  string,
  {
    id: string;
    name: string;
    subtitle: string;
    cuisines: string;
  }[]
> = {
  food: [
    {
      id: "1",
      name: "Bheemas Family Dhaba",
      subtitle: "Biryani • Starters • Tandoori",
      cuisines: "Biryani, Indian",
    },
    {
      id: "2",
      name: "Vempa Raju Gari Vantillu",
      subtitle: "Biryani • Curry",
      cuisines: "Andhra, Home Food",
    },
  ],
  grocery: [
    {
      id: "1",
      name: "Fresh Mart",
      subtitle: "Daily essentials",
      cuisines: "Groceries",
    },
    {
      id: "2",
      name: "Green Basket",
      subtitle: "Fruits & Vegetables",
      cuisines: "Fresh Produce",
    },
  ],
  shops: [
    {
      id: "1",
      name: "City General Store",
      subtitle: "All household items",
      cuisines: "General Store",
    },
  ],
  pharmacy: [
    {
      id: "1",
      name: "Apollo Pharmacy",
      subtitle: "Medicines & healthcare",
      cuisines: "Pharmacy",
    },
  ],
};

const BANNERS = [
  {
    id: "1",
    title: "50% OFF",
    subtitle: "On your first order",
    icon: "pricetag-outline",
    bg: "#2563EB",
  },
  {
    id: "2",
    title: "Free Delivery",
    subtitle: "Today only",
    icon: "bicycle-outline",
    bg: "#059669",
  },
];

/* -------------------- COMPONENT -------------------- */

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [locationName, setLocationName] = useState("Fetching location...");
  const [loadingLocation, setLoadingLocation] = useState(true);

  /* ---------- LOCATION ---------- */
  useEffect(() => {
    (async () => {
      try {
        const { status } =
          await Location.requestForegroundPermissionsAsync();

        if (status !== "granted") {
          setLocationName("Location denied");
          setLoadingLocation(false);
          Alert.alert(
            "Permission required",
            "Location permission is needed for delivery"
          );
          return;
        }

        const position = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
        });

        const address = await Location.reverseGeocodeAsync({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });

        if (address.length > 0) {
          const place = address[0];
          setLocationName(
            place.city ||
              place.district ||
              place.region ||
              "Your area"
          );
        }
      } catch {
        setLocationName("Unable to fetch location");
      } finally {
        setLoadingLocation(false);
      }
    })();
  }, []);

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>

        {/* HEADER */}
        <View className="flex-row items-center justify-between px-6 pt-4">
          <View>
            <Text className="text-xs text-muted">Deliver to</Text>
            <View className="flex-row items-center">
              <Ionicons name="location-outline" size={16} color="white" />
              {loadingLocation ? (
                <ActivityIndicator
                  size="small"
                  color="white"
                  style={{ marginLeft: 8 }}
                />
              ) : (
                <Text className="text-white font-semibold text-lg ml-2">
                  {locationName}
                </Text>
              )}
            </View>
          </View>

          <Pressable
            onPress={() => router.replace("/")}
            className="w-10 h-10 rounded-full bg-input items-center justify-center"
          >
            <Ionicons name="person-outline" size={22} color="white" />
          </Pressable>
        </View>

        {/* SEARCH */}
        <View className="px-6 mt-6">
          <View className="flex-row items-center bg-input rounded-2xl px-4 py-3">
            <Ionicons name="search" size={18} color="#94a3b8" />
            <TextInput
              value={search}
              onChangeText={setSearch}
              placeholder="Search food, groceries, shops"
              placeholderTextColor="#94a3b8"
              className="flex-1 text-white ml-3"
            />
          </View>
        </View>

        {/* BANNERS */}
        {!search && !selectedCategory && (
          <View className="mt-6">
            <FlatList
              data={BANNERS}
              horizontal
              keyExtractor={(item) => item.id}
              showsHorizontalScrollIndicator={false}
              contentContainerStyle={{ paddingHorizontal: 24 }}
              renderItem={({ item }) => (
                <View
                  style={{
                    width: 280,
                    height: 130,
                    backgroundColor: item.bg,
                    borderRadius: 24,
                    padding: 20,
                    marginRight: 16,
                    justifyContent: "space-between",
                  }}
                >
                  <Ionicons name={item.icon as any} size={30} color="white" />
                  <View>
                    <Text className="text-white text-xl font-bold">
                      {item.title}
                    </Text>
                    <Text className="text-white/90">
                      {item.subtitle}
                    </Text>
                  </View>
                </View>
              )}
            />
          </View>
        )}

        {/* CATEGORIES */}
        {!selectedCategory && (
          <View className="px-6 mt-8">
            <Text className="text-white text-xl font-bold mb-4">
              What are you looking for?
            </Text>

            <View className="flex-row flex-wrap justify-between">
              {CATEGORIES.map((item) => (
                <Pressable
                  key={item.id}
                  onPress={() => setSelectedCategory(item.id)}
                  className="w-[48%] bg-card rounded-3xl mb-4 py-6 items-center"
                >
                  <View className="w-16 h-16 rounded-full bg-input items-center justify-center mb-3">
                    <Ionicons
                      name={item.icon as any}
                      size={30}
                      color="white"
                    />
                  </View>
                  <Text className="text-white font-semibold">
                    {item.title}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

        {/* SHOPS (SWIGGY STYLE) */}
        {selectedCategory && (
          <View className="px-6 mt-8">
            <Pressable
              onPress={() => setSelectedCategory(null)}
              className="mb-4 flex-row items-center"
            >
              <Ionicons name="arrow-back" size={20} color="white" />
              <Text className="text-white ml-2">Back</Text>
            </Pressable>

            {SHOPS[selectedCategory].map((shop) => (
              <View
                key={shop.id}
                className="bg-card rounded-3xl mb-6 overflow-hidden"
              >
                {/* IMAGE */}
                <View className="relative">
                  <Image
                    source={{
                      uri: `https://picsum.photos/600/400?random=${shop.id}`,
                    }}
                    className="w-full h-44"
                  />

                  {/* NEW TAG */}
                  <View className="absolute top-3 left-3 bg-red-600 px-3 py-1 rounded-full">
                    <Text className="text-white text-xs font-semibold">
                      New
                    </Text>
                  </View>

                  {/* HEART */}
                  <View className="absolute top-3 right-3 bg-white/90 p-2 rounded-full">
                    <Ionicons name="heart-outline" size={18} color="#e11d48" />
                  </View>
                </View>

                {/* DETAILS */}
                <View className="p-4">
                  <Text className="text-white text-lg font-bold">
                    {shop.name}
                  </Text>
                  <Text className="text-muted mt-1">
                    {shop.subtitle}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        )}

        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
}
