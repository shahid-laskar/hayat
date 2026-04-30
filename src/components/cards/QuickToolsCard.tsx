import React from "react";
import { View, Text, TouchableOpacity } from "react-native";

const TOOLS = [
  { icon: "📖", label: "Quran", sub: "114 Surahs", color: "#c8aa64" },
  { icon: "🧭", label: "Qibla", sub: "Direction", color: "#90b8ff" },
  { icon: "📿", label: "Dhikr", sub: "Tasbīḥ", color: "#a78bfa" },
  { icon: "🌙", label: "Hijri", sub: "Calendar", color: "#6ee7b7" },
];

export function QuickToolsCard() {
  return (
    <View>
      <Text className="text-white/40 text-[10px] font-sans font-bold uppercase tracking-[0.15em] mb-3 pl-1">
        Quick Tools
      </Text>
      
      <View className="flex-row flex-wrap gap-2.5">
        {TOOLS.map((tool) => (
          <TouchableOpacity
            key={tool.label}
            activeOpacity={0.7}
            style={{ width: "48.5%" }}
            className="bg-white/[0.04] border border-white/[0.07] rounded-[16px] p-4"
          >
            <View className="mb-2">
              <Text className="text-[24px]">{tool.icon}</Text>
            </View>
            <Text className="text-white font-display text-[14px] font-semibold mb-0.5">
              {tool.label}
            </Text>
            <Text style={{ color: tool.color }} className="text-[11px] font-sans opacity-70">
              {tool.sub}
            </Text>
          </TouchableOpacity>
        ))}
      </View>
    </View>
  );
}
