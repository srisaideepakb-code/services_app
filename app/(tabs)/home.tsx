import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  FlatList,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ALL_CATEGORIES = [
  { id: "1", title: "Food", icon: "fast-food-outline" },
  { id: "2", title: "Groceries", icon: "cart-outline" },
  { id: "3", title: "Local Shops", icon: "storefront-outline" },
  { id: "4", title: "Pharmacy", icon: "medkit-outline" },
];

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

export default function Home() {
  const [search, setSearch] = useState("");
  const [locationName, setLocationName] = useState("Fetching location...");
  const [loadingLocation, setLoadingLocation] = useState(true);

  const filteredCategories = ALL_CATEGORIES.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  // 📍 GET CURRENT LOCATION (TYPE-SAFE)
  useEffect(() => {
    (async () => {
      try {
        const { status } =
          await Location.requestForegroundPermissionsAsync();

        if (status !== "granted") {
          setLocationName("Location permission denied");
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

          // ✅ ONLY TYPED FIELDS
          setLocationName(
            place.city ||
              place.district ||
              place.region ||
              "Your area"
          );
        } else {
          setLocationName("Location found");
        }
      } catch (error) {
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

          {/* LOCATION */}
          <View>
            <Text className="text-xs text-muted">Deliver to</Text>
            <View className="flex-row items-center">
              <Ionicons
                name="location-outline"
                size={16}
                color="white"
              />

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

          {/* PROFILE → LOGIN */}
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
        {!search && (
          <View className="mt-6">
            <FlatList
              data={BANNERS}
              keyExtractor={(item) => item.id}
              horizontal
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
                  <Ionicons
                    name={item.icon as any}
                    size={30}
                    color="white"
                  />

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
        <View className="px-6 mt-8">
          <Text className="text-white text-xl font-bold mb-4">
            {search ? "Search Results" : "What are you looking for?"}
          </Text>

          <View className="flex-row flex-wrap justify-between">
            {filteredCategories.map((item) => (
              <Pressable
                key={item.id}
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

        <View className="h-10" />
      </ScrollView>
    </SafeAreaView>
  );
}
