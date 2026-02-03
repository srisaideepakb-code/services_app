// src/seller-components/StatsCard.tsx
import { Ionicons } from "@expo/vector-icons";
import { Text, View } from "react-native";

interface StatsCardProps {
  icon: keyof typeof Ionicons.glyphMap;
  iconColor: string;
  iconBg: string;
  value: string | number;
  label: string;
}

export default function StatsCard({
  icon,
  iconColor,
  iconBg,
  value,
  label,
}: StatsCardProps) {
  return (
    <View className="w-[48%] bg-card rounded-2xl p-4 mb-4">
      <View
        className="w-12 h-12 rounded-full items-center justify-center mb-3"
        style={{ backgroundColor: iconBg }}
      >
        <Ionicons name={icon} size={24} color={iconColor} />
      </View>
      <Text className="text-white text-2xl font-bold">{value}</Text>
      <Text className="text-muted mt-1">{label}</Text>
    </View>
  );
}