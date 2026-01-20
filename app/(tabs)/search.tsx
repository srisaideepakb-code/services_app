import { Ionicons } from "@expo/vector-icons";
import { useState } from "react";
import {
    Keyboard,
    Pressable,
    ScrollView,
    Text,
    TextInput,
    View,
} from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const SEARCH_ITEMS = [
  "Pizza",
  "Burger",
  "Biryani",
  "Groceries",
  "Milk",
  "Vegetables",
  "Pharmacy",
  "Medicines",
  "Bakery",
];

export default function Search() {
  const [query, setQuery] = useState("");

  const results = SEARCH_ITEMS.filter((item) =>
    item.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <SafeAreaView className="flex-1 bg-background">
      <Pressable style={{ flex: 1 }} onPress={Keyboard.dismiss}>
        <ScrollView
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
          className="px-6 pt-6"
        >
          {/* HEADER */}
          <Text className="text-white text-2xl font-bold mb-4">
            Search
          </Text>

          {/* SEARCH INPUT */}
          <View className="bg-input rounded-2xl px-4 py-3 flex-row items-center">
            <Ionicons name="search" size={18} color="#94a3b8" />
            <TextInput
              value={query}
              onChangeText={setQuery}
              placeholder="Search food, groceries, shops"
              placeholderTextColor="#94a3b8"
              className="flex-1 text-white ml-3"
            />

            {query.length > 0 && (
              <Pressable onPress={() => setQuery("")}>
                <Ionicons
                  name="close-circle"
                  size={20}
                  color="#94a3b8"
                />
              </Pressable>
            )}
          </View>

          {/* RESULTS */}
          <View className="mt-6">
            {query.length === 0 ? (
              <Text className="text-muted">
                Start typing to search
              </Text>
            ) : results.length === 0 ? (
              <Text className="text-muted">
                No results found
              </Text>
            ) : (
              results.map((item) => (
                <View
                  key={item}
                  className="py-4 border-b border-white/10"
                >
                  <Text className="text-white text-lg">
                    {item}
                  </Text>
                </View>
              ))
            )}
          </View>
        </ScrollView>
      </Pressable>
    </SafeAreaView>
  );
}
