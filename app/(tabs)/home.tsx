import { Ionicons } from "@expo/vector-icons";
import * as Location from "expo-location";
import { router } from "expo-router";
import { useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Pressable,
  ScrollView,
  Text,
  TextInput,
  View
} from "react-native";
import { SafeAreaView, useSafeAreaInsets } from "react-native-safe-area-context";

import BannerList from "@/src/components/BannerList";
import ItemCard from "@/src/components/ItemCard";
import ShopCard from "@/src/components/ShopCard";
import { useAuth } from "@/src/context/authContext";
import { BANNERS, CATEGORIES, SHOPS } from "@/src/data/homeData";

export default function Home() {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [selectedShop, setSelectedShop] = useState<string | null>(null);
  const [locationName, setLocationName] = useState("Fetching location...");
  const [loadingLocation, setLoadingLocation] = useState(true);
  const insets = useSafeAreaInsets();

  const { user, logout, isAuthenticated } = useAuth();

  /* LOCATION */
  useEffect(() => {
    (async () => {
      try {
        const { status } =
          await Location.requestForegroundPermissionsAsync();

        if (status !== "granted") {
          setLocationName("Location denied");
          return;
        }

        const pos = await Location.getCurrentPositionAsync({});
        const address = await Location.reverseGeocodeAsync({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        });

        if (address.length > 0) {
          const p = address[0];
          setLocationName(
            p.city || p.district || p.region || "Your area"
          );
        }
      } catch {
        setLocationName("Unable to fetch location");
      } finally {
        setLoadingLocation(false);
      }
    })();
  }, []);

  const handleShopClick = (shopId: string) => {
    setSelectedShop(shopId);
  };

  const handleBackFromShop = () => {
    setSelectedShop(null);
  };

  const handleBackFromCategory = () => {
    setSelectedCategory(null);
    setSelectedShop(null);
  };

  const handleProfilePress = () => {
    if (isAuthenticated) {
      Alert.alert(
        "Profile",
        `Logged in as ${user?.fullName || user?.email}`,
        [
          { text: "Cancel", style: "cancel" },
          {
            text: "Logout",
            style: "destructive",
            onPress: async () => {
              await logout();
              router.replace("/");
            },
          },
        ]
      );
    } else {
      router.replace("/");
    }
  };

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingBottom: insets.bottom + 80,
        }}
      >

        {/* HEADER */}
        <View className="flex-row justify-between px-6 pt-4">
          <View>
            <Text className="text-xs text-muted">Deliver to</Text>
            <View className="flex-row items-center">
              <Ionicons name="location-outline" size={16} color="white" />
              {loadingLocation ? (
                <ActivityIndicator color="white" style={{ marginLeft: 8 }} />
              ) : (
                <Text className="text-white ml-2 font-semibold">
                  {locationName}
                </Text>
              )}
            </View>
          </View>

          <Pressable
            onPress={handleProfilePress}
            className="w-10 h-10 bg-input rounded-full items-center justify-center"
          >
            <Ionicons name="person-outline" size={22} color="white" />
          </Pressable>
        </View>

        {/* SEARCH */}
        <View className="px-6 mt-6">
          <View className="flex-row bg-input rounded-2xl px-4 py-3">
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
          <BannerList banners={BANNERS} />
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
                  <Ionicons name={item.icon as any} size={30} color="white" />
                  <Text className="text-white mt-2 font-semibold">
                    {item.title}
                  </Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

        {/* SHOPS LIST */}
        {selectedCategory && !selectedShop && (
          <View className="px-6 mt-8">
            <Pressable
              onPress={handleBackFromCategory}
              className="flex-row items-center mb-4"
            >
              <Ionicons name="arrow-back" size={20} color="white" />
              <Text className="text-white ml-2">Back</Text>
            </Pressable>

            {SHOPS[selectedCategory]?.map((shop) => (
              <Pressable key={shop.id} onPress={() => handleShopClick(shop.id)}>
                <ShopCard
                  shop={shop}
                  category={selectedCategory}
                />
              </Pressable>
            ))}
          </View>
        )}

        {/* SHOP ITEMS */}
        {selectedCategory && selectedShop && (
          <View className="px-6 mt-8">
            <Pressable
              onPress={handleBackFromShop}
              className="flex-row items-center mb-4"
            >
              <Ionicons name="arrow-back" size={20} color="white" />
              <Text className="text-white ml-2">Back to Shops</Text>
            </Pressable>

            {/* SHOP DETAILS */}
            {(() => {
              const shop = SHOPS[selectedCategory]?.find(s => s.id === selectedShop);
              if (!shop) return null;

              return (
                <>
                  <View className="mb-6">
                    <Text className="text-white text-2xl font-bold">
                      {shop.name}
                    </Text>
                    <Text className="text-muted mt-1">
                      {shop.subtitle}
                    </Text>
                  </View>

                  {/* ITEMS LIST */}
                  {shop.items.map((item) => (
                    <ItemCard 
                      key={item.id} 
                      item={item} 
                      shopName={shop.name}
                    />
                  ))}
                </>
              );
            })()}
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}