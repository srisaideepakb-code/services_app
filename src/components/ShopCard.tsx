import { Image, Pressable, Text, View } from "react-native";

export default function ShopCard({ shop, category }: any) {
  return (
    <Pressable className="bg-card rounded-3xl mb-6">
      {/* IMAGE + CONTENT WRAPPER */}
      <View
        style={{
          borderRadius: 24,
          overflow: "hidden",
        }}
      >
        {/* IMAGE */}
        <Image
          source={{
            uri: `https://picsum.photos/600/400?seed=${category}-${shop.id}`,
          }}
          style={{ width: "100%", height: 190 }}
          resizeMode="cover"
        />

        {/* TEXT INSIDE IMAGE (BOTTOM) */}
        <View
          style={{
            position: "absolute",
            bottom: 0,
            left: 0,
            right: 0,
            padding: 12,
          }}
        >
          <Text className="text-white text-lg font-bold">
            {shop.name}
          </Text>
          <Text className="text-muted">
            {shop.subtitle}
          </Text>
        </View>
      </View>
    </Pressable>
  );
}
