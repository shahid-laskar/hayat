import React, { useState, useEffect } from "react";
import { View, Text, TouchableOpacity, Dimensions } from "react-native";
import Svg, { Defs, LinearGradient, Stop, Rect, Circle } from "react-native-svg";
import Animated, { 
  useSharedValue, 
  useAnimatedStyle, 
  withRepeat, 
  withTiming, 
  withSequence,
  interpolate,
  FadeInUp
} from "react-native-reanimated";
import { PRAYERS, getNextPrayer, getMinutesUntil } from "../../lib/prayer";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export function NextPrayerCard() {
  const [now, setNow] = useState(new Date());
  const pulse = useSharedValue(0);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 10000);
    pulse.value = withRepeat(withTiming(1, { duration: 2000 }), -1, false);
    return () => clearInterval(t);
  }, []);

  const nextPrayer = getNextPrayer(now);
  const diff = getMinutesUntil(nextPrayer, now);
  const hours = Math.floor(diff / 60);
  const mins = diff % 60;

  const animatedBadgeStyle = useAnimatedStyle(() => ({
    transform: [{ scale: interpolate(pulse.value, [0, 0.7, 1], [0.95, 1, 0.95]) }],
    shadowOpacity: interpolate(pulse.value, [0, 0.7, 1], [0.2, 0.4, 0.2]),
    shadowRadius: interpolate(pulse.value, [0, 0.7, 1], [4, 16, 4]),
    shadowColor: "rgba(100,160,255,0.4)",
  }));

  return (
    <Animated.View 
      entering={FadeInUp.duration(500)}
      className="rounded-[20px] overflow-hidden" 
      style={{ 
        borderWidth: 1, 
        borderColor: "rgba(100,160,255,0.15)",
        backgroundColor: "#0f2340"
      }}
    >
      <Svg width={SCREEN_WIDTH - 40} height="240" className="absolute inset-0">
        <Defs>
          <LinearGradient id="cardGrad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#1e3a5f" />
            <Stop offset="100%" stopColor="#0f2340" />
          </LinearGradient>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#cardGrad)" />
        
        <Circle cx="100%" cy="0%" r="120" fill="white" opacity="0.1" />
        <Circle cx="100%" cy="0%" r="160" fill="white" opacity="0.07" />
      </Svg>

      <View className="p-5">
        <Text className="text-[#96beff]/70 text-[10px] font-sans tracking-[0.15em] uppercase mb-2">
          Next Prayer
        </Text>

        <View className="flex-row justify-between items-end mb-6">
          <View>
            <Text className="font-display text-[32px] font-semibold text-white leading-tight">
              {nextPrayer.name}
            </Text>
            <Text className="text-[#96beff]/80 text-[22px] font-sans font-light mt-1">
              {nextPrayer.time}
            </Text>
          </View>
          
          <Animated.View 
            style={animatedBadgeStyle}
            className="bg-[#64a0ff]/12 border border-[#64a0ff]/20 rounded-xl px-3 py-2 items-center"
          >
            <Text className="text-[#96beff]/60 text-[10px] font-sans font-bold uppercase tracking-[0.1em] mb-0.5">
              in
            </Text>
            <Text className="text-[#90b8ff] font-display text-[18px] font-semibold">
              {hours}h {mins}m
            </Text>
          </Animated.View>
        </View>

        <View className="flex-row gap-1.5 mt-2">
          {PRAYERS.map((p) => {
            const isNext = p.name === nextPrayer.name;
            return (
              <View
                key={p.name}
                className={`flex-1 rounded-xl py-2 items-center border ${
                  isNext 
                    ? "bg-[#64a0ff]/20 border-[#64a0ff]/40" 
                    : "bg-white/4 border-white/6"
                }`}
              >
                <Text className={`text-[9px] font-sans font-medium uppercase tracking-[0.08em] mb-1 ${
                  isNext ? "#90b8ff" : "rgba(255,255,255,0.4)"
                }`} style={{ color: isNext ? "#90b8ff" : "rgba(255,255,255,0.4)" }}>
                  {p.name}
                </Text>
                <Text className={`text-[11px] font-sans ${
                  isNext ? "text-white" : "rgba(255,255,255,0.5)"
                }`} style={{ color: isNext ? "white" : "rgba(255,255,255,0.5)" }}>
                  {p.time}
                </Text>
                {isNext && (
                  <View className="w-1 h-1 rounded-full bg-[#90b8ff] mt-1" />
                )}
              </View>
            );
          })}
        </View>
      </View>
    </Animated.View>
  );
}
