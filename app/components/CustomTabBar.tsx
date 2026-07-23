import { Ionicons } from "@expo/vector-icons";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { View, Pressable, Text } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const icons = {
  index: "home",
  search: "search",
  saved: "heart",
  profile: "person",
} as const;

export default function CustomTabBar({
  state,
  descriptors,
  navigation,
}: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        position: "absolute",
        left: 20,
        right: 20,
        bottom: insets.bottom + 10,
      }}
    >
      <View
        className="flex-row items-center justify-around rounded-3xl bg-white py-3 shadow-lg"
        style={{
          elevation: 10,
        }}
      >
        {state.routes.map((route, index) => {
          const focused = state.index === index;

          const onPress = () => {
            navigation.navigate(route.name);
          };

          return (
         <Pressable
  key={route.key}
  onPress={onPress}
  className="flex-1 items-center justify-center"
>
  <Ionicons
    name={
      focused
        ? icons[route.name as keyof typeof icons]
        : (`${icons[route.name as keyof typeof icons]}-outline` as const)
    }
    size={24}
    color={focused ? "#2563EB" : "#64748B"}
  />

  <Text
    className={`mt-1 text-xs ${
      focused
        ? "font-semibold text-blue-600"
        : "text-slate-500"
    }`}
  >
    {descriptors[route.key].options.title}
  </Text>
</Pressable>
          );
        })}
      </View>
    </View>
  );
}