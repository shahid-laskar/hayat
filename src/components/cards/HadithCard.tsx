import React from "react";
import { View, Text, Dimensions } from "react-native";
import Svg, { Defs, LinearGradient, Stop, Rect } from "react-native-svg";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export function HadithCard() {
  return (
    <View 
      className="rounded-[20px] overflow-hidden" 
      style={{ 
        borderWidth: 1, 
        borderColor: "rgba(100,180,100,0.15)",
        backgroundColor: "#152012"
      }}
    >
      <Svg width={SCREEN_WIDTH - 40} height="180" className="absolute inset-0">
        <Defs>
          <LinearGradient id="hadithGrad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#1e2d1a" />
            <Stop offset="100%" stopColor="#152012" />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#hadithGrad)" />
      </Svg>

      <View className="p-5">
        <Text className="text-[#64c864] text-[10px] font-sans font-bold tracking-[0.15em] uppercase mb-3">
          Ḥadīth of the Day
        </Text>
        
        <Text className="text-[#c8f0c8]/85 font-italic text-[14px] leading-[24px] mb-3 italic">
          "Faith is composed of seventy-odd branches; of which the highest is belief in 'Lā ilāha illallāh', and the lowest is removing harm from the road."
        </Text>

        <View>
          <Text className="text-[#64c864]/50 text-[11px] font-sans">
            — Prophet Muḥammad ﷺ
          </Text>
          <Text className="text-[#64c864]/35 text-[10px] font-sans mt-1 tracking-wider">
            Bukhārī, Iman 3; Muslim, Iman 57
          </Text>
        </View>
      </View>
    </View>
  );
}
