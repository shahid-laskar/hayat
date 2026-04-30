import React from "react";
import { View, Text, TouchableOpacity, Platform } from "react-native";
import { BottomTabBarProps } from "@react-navigation/bottom-tabs";
import { useSafeAreaInsets } from "react-native-safe-area-context";

const TABS = [
  { id: "today", name: "today", icon: "⌂", label: "Home" },
  { id: "quran", name: "quran", icon: "☽", label: "Quran" },
  { id: "worship", name: "worship", icon: "🕌", label: "Prayer" },
  { id: "grow", name: "grow", icon: "📿", label: "Dhikr" },
  { id: "me", name: "me", icon: "⋯", label: "More" },
];

export function BottomTabBar({ state, descriptors, navigation }: BottomTabBarProps) {
  const insets = useSafeAreaInsets();

  return (
    <View 
      className="absolute bottom-0 left-0 right-0 z-50 bg-[#0c1220]/95"
      style={{ 
        paddingBottom: Math.max(insets.bottom, 10),
        borderTopWidth: 1,
        borderTopColor: "rgba(255,255,255,0.07)",
      }}
    >
      <View className="flex-row justify-around items-center pt-2.5 pb-2 px-2">
        {TABS.map((tab) => {
          const isFocused = state.routes[state.index].name === tab.name;

          const onPress = () => {
            const event = navigation.emit({
              type: "tabPress",
              target: tab.name,
              canPreventDefault: true,
            });

            if (!isFocused && !event.defaultPrevented) {
              navigation.navigate(tab.name);
            }
          };

          return (
            <TouchableOpacity
              key={tab.id}
              onPress={onPress}
              activeOpacity={0.7}
              className="items-center justify-center py-1.5 px-3"
            >
              <Text 
                style={{ 
                  fontSize: isFocused ? 22 : 20,
                  opacity: isFocused ? 1 : 0.4,
                  color: isFocused ? "#c8aa64" : "white",
                  transform: [{ scale: isFocused ? 1.1 : 1 }]
                }}
              >
                {tab.icon}
              </Text>
              <Text 
                className={`text-[10px] mt-1 font-sans tracking-widest ${
                  isFocused ? "text-[#c8aa64]" : "text-white/35"
                }`}
              >
                {tab.label}
              </Text>
              {isFocused && (
                <View className="w-1 h-1 rounded-full bg-[#c8aa64] mt-0.5" />
              )}
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
}
