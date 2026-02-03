import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { Alert, Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function SellerProfile() {
  const sellerInfo = {
    name: "John Doe",
    email: "john@example.com",
    phone: "9876543210",
    businessName: "Fresh Mart",
  };

  const handleLogout = () => {
    Alert.alert(
      "Logout",
      "Are you sure you want to logout?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Logout",
          style: "destructive",
          onPress: () => router.replace("/"),
        },
      ]
    );
  };

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-background">
      <ScrollView showsVerticalScrollIndicator={false}>
        {/* HEADER */}
        <View className="px-6 pt-4 pb-6">
          <Text className="text-white text-2xl font-bold mb-8">Profile</Text>

          {/* PROFILE INFO */}
          <View className="bg-card rounded-2xl p-6 mb-6">
            <View className="w-20 h-20 bg-primary rounded-full items-center justify-center mb-4 self-center">
              <Text className="text-white text-3xl font-bold">
                {sellerInfo.name.charAt(0)}
              </Text>
            </View>

            <Text className="text-white text-xl font-bold text-center mb-1">
              {sellerInfo.name}
            </Text>
            <Text className="text-muted text-center mb-4">Seller Account</Text>

            <View className="border-t border-white/10 pt-4">
              <View className="flex-row items-center mb-3">
                <Ionicons name="mail-outline" size={20} color="#94a3b8" />
                <Text className="text-white ml-3">{sellerInfo.email}</Text>
              </View>

              <View className="flex-row items-center mb-3">
                <Ionicons name="call-outline" size={20} color="#94a3b8" />
                <Text className="text-white ml-3">{sellerInfo.phone}</Text>
              </View>

              <View className="flex-row items-center">
                <Ionicons name="storefront-outline" size={20} color="#94a3b8" />
                <Text className="text-white ml-3">{sellerInfo.businessName}</Text>
              </View>
            </View>
          </View>

          {/* MENU ITEMS */}
          <Pressable className="bg-card py-4 px-4 rounded-2xl mb-3 flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Ionicons name="person-outline" size={22} color="white" />
              <Text className="text-white ml-3 text-base">Edit Profile</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
          </Pressable>

          <Pressable className="bg-card py-4 px-4 rounded-2xl mb-3 flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Ionicons name="notifications-outline" size={22} color="white" />
              <Text className="text-white ml-3 text-base">Notifications</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
          </Pressable>

          <Pressable className="bg-card py-4 px-4 rounded-2xl mb-3 flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Ionicons name="help-circle-outline" size={22} color="white" />
              <Text className="text-white ml-3 text-base">Help & Support</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
          </Pressable>

          <Pressable className="bg-card py-4 px-4 rounded-2xl mb-6 flex-row items-center justify-between">
            <View className="flex-row items-center">
              <Ionicons name="shield-checkmark-outline" size={22} color="white" />
              <Text className="text-white ml-3 text-base">Privacy Policy</Text>
            </View>
            <Ionicons name="chevron-forward" size={20} color="#94a3b8" />
          </Pressable>

          {/* LOGOUT BUTTON */}
          <Pressable
            onPress={handleLogout}
            className="bg-red-500/20 py-4 px-4 rounded-2xl border border-red-500"
          >
            <View className="flex-row items-center justify-center">
              <Ionicons name="log-out-outline" size={22} color="#ef4444" />
              <Text className="text-red-500 ml-3 text-base font-semibold">
                Logout
              </Text>
            </View>
          </Pressable>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}