import { Ionicons } from "@expo/vector-icons";
import { FlatList, Text, View } from "react-native";

export default function BannerList({ banners }: any) {
  return (
    <View className="mt-6">
      <FlatList
        data={banners}
        horizontal
        keyExtractor={(item) => item.id}
        showsHorizontalScrollIndicator={false}

        // ANDROID-SAFE spacing
        ItemSeparatorComponent={() => <View style={{ width: 16 }} />}

        contentContainerStyle={{
          paddingHorizontal: 24,
        }}

        renderItem={({ item }) => (
          /* OUTER WRAPPER (handles borderRadius + clipping) */
          <View
            style={{
              width: 280,
              height: 130,
              borderRadius: 24,
              overflow: "hidden",
            }}
          >
            {/* INNER CONTENT (background + padding) */}
            <View
              style={{
                flex: 1,
                backgroundColor: item.bg,
                padding: 20,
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
          </View>
        )}
      />
    </View>
  );
}
