import React, { useEffect } from "react";
import { View, Text, Dimensions } from "react-native";
import Svg, { 
  Defs, 
  LinearGradient, 
  Stop, 
  Rect, 
  Circle, 
  G, 
  Mask, 
  Text as SvgText 
} from "react-native-svg";
import Animated, { 
  useSharedValue, 
  useAnimatedProps, 
  withRepeat, 
  withTiming, 
  interpolate 
} from "react-native-reanimated";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const AnimatedRect = Animated.createAnimatedComponent(Rect);

export function AyahCard() {
  const shimmerPos = useSharedValue(-SCREEN_WIDTH);

  useEffect(() => {
    shimmerPos.value = withRepeat(
      withTiming(SCREEN_WIDTH, { duration: 3000 }),
      -1,
      false
    );
  }, []);

  const animatedShimmerProps = useAnimatedProps(() => ({
    x: shimmerPos.value,
  }));

  const cardWidth = SCREEN_WIDTH - 40;

  return (
    <View 
      className="rounded-[20px] overflow-hidden" 
      style={{ 
        borderWidth: 1, 
        borderColor: "rgba(200,170,100,0.15)",
        backgroundColor: "#16213e"
      }}
    >
      <Svg width={cardWidth} height="220" className="absolute inset-0">
        <Defs>
          <LinearGradient id="ayahGrad" x1="0" y1="0" x2="1" y2="1">
            <Stop offset="0%" stopColor="#1a1a2e" />
            <Stop offset="100%" stopColor="#16213e" />
          </LinearGradient>
          
          <LinearGradient id="shimmerGrad" x1="0" y1="0" x2="1" y2="0">
            <Stop offset="0%" stopColor="#c8aa64" stopOpacity="0" />
            <Stop offset="50%" stopColor="#fff8e1" stopOpacity="0.8" />
            <Stop offset="100%" stopColor="#c8aa64" stopOpacity="0" />
          </LinearGradient>

          <Mask id="textMask">
            <SvgText
              x="50%"
              y="100"
              fill="white"
              fontSize="24"
              fontFamily="Amiri"
              textAnchor="middle"
              direction="rtl"
            >
              إِنَّ مَعَ الْعُسْرِ يُسْرًا
            </SvgText>
          </Mask>
        </Defs>

        {/* Background */}
        <Rect width="100%" height="100%" fill="url(#ayahGrad)" />
        
        {/* Decorative circle */}
        <G opacity="0.08" transform="translate(-20, -20)">
          <Circle cx="0" cy="0" r="100" fill="white" />
        </G>

        {/* Base Text (Darker gold) */}
        <SvgText
          x="50%"
          y="100"
          fill="#c8aa64"
          fontSize="24"
          fontFamily="Amiri"
          textAnchor="middle"
          direction="rtl"
          opacity={0.4}
        >
          إِنَّ مَعَ الْعُسْرِ يُسْرًا
        </SvgText>

        {/* Shimmering Text using Mask */}
        <G mask="url(#textMask)">
          <AnimatedRect
            y="70"
            width={SCREEN_WIDTH / 2}
            height="50"
            fill="url(#shimmerGrad)"
            animatedProps={animatedShimmerProps}
          />
        </G>
      </Svg>

      <View className="p-6 items-center">
        <View className="flex-row items-center gap-2 mb-16">
          <View className="w-5 h-[1px] bg-[#c8aa64]/40" />
          <Text className="text-[#c8aa64] text-[10px] font-sans font-bold tracking-[0.15em] uppercase">
            Āyah of the Day
          </Text>
          <View className="w-5 h-[1px] bg-[#c8aa64]/40" />
        </View>

        {/* Placeholder for SVG Text spacing */}
        <View className="h-10" />

        <Text className="text-white/65 text-center font-italic text-[13px] leading-5 italic mb-3">
          "Indeed, with hardship will be ease."
        </Text>

        <Text className="text-[#c8aa64]/50 text-center text-[11px] font-sans tracking-widest mt-1">
          Surah Ash-Sharh 94:6
        </Text>
      </View>
    </View>
  );
}
