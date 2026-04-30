import React from "react";
import { View, Text, Dimensions } from "react-native";
import Svg, { Defs, LinearGradient, Stop, Rect } from "react-native-svg";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export function TriviaCard() {
  return (
    <View 
      className="rounded-[20px] overflow-hidden" 
      style={{ 
        borderWidth: 1, 
        borderColor: "rgba(160,100,220,0.15)",
        backgroundColor: "#1e1228"
      }}
    >
      <Svg width={SCREEN_WIDTH - 40} height="200" className="absolute inset-0">
        <Defs>
          <LinearGradient id="triviaGrad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#2a1a3e" />
            <Stop offset="100%" stopColor="#1e1228" />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#triviaGrad)" />
      </Svg>

      <View className="p-5">
        <Text className="text-[#b478ff]/60 text-[10px] font-sans font-bold tracking-[0.15em] uppercase mb-3">
          Islamic Trivia
        </Text>
        
        <Text className="text-[#dcc8ff]/70 text-[11px] font-sans tracking-[0.08em] uppercase mb-1.5">
          Question
        </Text>
        
        <Text className="text-white/90 font-display text-[15px] font-medium leading-6 mb-4">
          How many Prophets were sent by Allah to mankind?
        </Text>

        <View className="bg-[#a064dc]/10 border border-[#a064dc]/20 rounded-[12px] p-3 px-4">
          <Text className="text-[#b478ff]/60 text-[10px] font-sans font-bold tracking-[0.1em] uppercase mb-1">
            Answer
          </Text>
          <Text className="text-[#c084fc] font-display text-[20px] font-semibold">
            Approximately 124,000
          </Text>
        </View>
      </View>
    </View>
  );
}
