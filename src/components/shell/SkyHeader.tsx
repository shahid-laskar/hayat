import React, { useEffect, useState, useMemo } from "react";
import { View, Text, TouchableOpacity, Dimensions } from "react-native";
import Svg, { 
  Defs, 
  LinearGradient, 
  Stop, 
  RadialGradient, 
  Rect, 
  Circle, 
  Ellipse, 
  Path, 
  G, 
  Line,
  Text as SvgText
} from "react-native-svg";
import Animated, { 
  useSharedValue, 
  useAnimatedProps, 
  withRepeat, 
  withTiming, 
  withDelay,
  interpolate,
  FadeInUp
} from "react-native-reanimated";
import { Bell } from "lucide-react-native";
import { getTimeOfDay, type TimeOfDay } from "../../lib/prayer";
import { useUserPrefs } from "../../core/store/prefs";

const { width: SCREEN_WIDTH } = Dimensions.get("window");
const AnimatedCircle = Animated.createAnimatedComponent(Circle);
const AnimatedG = Animated.createAnimatedComponent(G);

const SKY: Record<TimeOfDay, string[]> = {
  fajr:    ["#1a1a3e", "#2d1b4e", "#6b3a6b", "#c4726a"],
  morning: ["#4fc3f7", "#81d4fa", "#e1f5fe", "#fff9c4"],
  dhuhr:   ["#0288d1", "#29b6f6", "#81d4fa"],
  asr:     ["#0277bd", "#f57c00", "#ffcc02"],
  maghrib: ["#1a0533", "#7b1fa2", "#e91e63", "#ff6e40", "#ffca28"],
  isha:    ["#050a1a", "#0a1628", "#0d1f3c", "#1a2a50"],
};

const STARS = Array.from({ length: 80 }, (_, i) => ({
  id: i,
  x: Math.random() * SCREEN_WIDTH,
  y: Math.random() * 320,
  size: Math.random() * 1.5 + 0.3,
  opacity: Math.random() * 0.7 + 0.2,
  delay: Math.random() * 3,
}));

function Star({ x, y, size, opacity, delay }: any) {
  const opac = useSharedValue(opacity);
  const scale = useSharedValue(1);
  
  useEffect(() => {
    opac.value = withRepeat(withTiming(opacity * 0.3, { duration: (2 + delay) * 1000 }), -1, true);
    scale.value = withRepeat(withTiming(1.3, { duration: (2 + delay) * 1000 }), -1, true);
  }, []);

  const animatedProps = useAnimatedProps(() => ({
    opacity: opac.value,
    transform: [{ scale: scale.value }]
  }));

  return <AnimatedCircle cx={x} cy={y} r={size} fill="white" animatedProps={animatedProps} />;
}

export function SkyHeader() {
  const name = useUserPrefs((s) => s.name) || "Shahid";
  const [now, setNow] = useState(new Date());
  const floatAnim = useSharedValue(0);

  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 60000);
    floatAnim.value = withRepeat(withTiming(1, { duration: 6000 }), -1, true);
    return () => clearInterval(t);
  }, []);

  const tod = getTimeOfDay(now);
  const grad = SKY[tod];
  const isNight = tod === "isha" || tod === "fajr";
  const isMaghrib = tod === "maghrib";
  
  const celestialX = isNight || isMaghrib ? SCREEN_WIDTH * (300/390) : SCREEN_WIDTH * (290/390);
  const celestialY = useMemo(() => {
    return { fajr: 200, morning: 80, dhuhr: 50, asr: 70, maghrib: 180, isha: 100 }[tod];
  }, [tod]);

  const animatedCelestialProps = useAnimatedProps(() => ({
    transform: [
      { translateX: celestialX },
      { translateY: celestialY + interpolate(floatAnim.value, [0, 1], [0, -8]) }
    ]
  }));

  const timeStr = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" });
  const islamicDate = "12 Dhu al-Qiʿdah 1447 AH";

  return (
    <View className="h-[320px] w-full relative overflow-hidden bg-[#0c1220]">
      <Svg width={SCREEN_WIDTH} height="320" className="absolute inset-0">
        <Defs>
          <LinearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
            {grad.map((c, i) => (
              <Stop key={i} offset={`${(i / (grad.length - 1)) * 100}%`} stopColor={c} />
            ))}
          </LinearGradient>
          
          <RadialGradient id="moonGlow" cx="50%" cy="50%" rx="50%" ry="50%">
            <Stop offset="0%" stopColor="rgba(200,220,255,0.3)" />
            <Stop offset="100%" stopColor="rgba(200,220,255,0)" />
          </RadialGradient>
          
          <RadialGradient id="sunGlow" cx="50%" cy="50%" rx="50%" ry="50%">
            <Stop offset="0%" stopColor="rgba(255,220,80,0.5)" />
            <Stop offset="60%" stopColor="rgba(255,160,30,0.2)" />
            <Stop offset="100%" stopColor="rgba(255,100,0,0)" />
          </RadialGradient>

          <LinearGradient id="horizonHaze" x1="0" y1="0" x2="0" y2="1">
            <Stop offset="0%" stopColor="rgba(0,0,0,0)" />
            <Stop offset="100%" stopColor="rgba(12,18,32,1)" />
          </LinearGradient>
        </Defs>

        <Rect width={SCREEN_WIDTH} height="320" fill="url(#skyGrad)" />

        {(isNight || tod === "fajr" || isMaghrib) && (
          <G>
            {STARS.map((s) => (
              <Star key={s.id} {...s} />
            ))}
          </G>
        )}

        <Ellipse
          cx={celestialX}
          cy={celestialY}
          rx="80"
          ry="80"
          fill={isNight || isMaghrib ? "url(#moonGlow)" : "url(#sunGlow)"}
        />

        {isNight || isMaghrib || tod === "fajr" ? (
          <AnimatedG animatedProps={animatedCelestialProps}>
            <Circle r="34" fill="#e8eef8" opacity="0.95" />
            <Circle cx="-8" cy="-10" r="5" fill="#d0d8ec" opacity="0.6" />
            <Circle cx="12" cy="8" r="3.5" fill="#d0d8ec" opacity="0.5" />
            <Circle cx="-2" cy="16" r="2.5" fill="#d0d8ec" opacity="0.4" />
            <Circle cx="18" cy="-8" r="2" fill="#d0d8ec" opacity="0.4" />
            <Circle cx="12" cy="-2" r="28" fill={grad[Math.min(1, grad.length - 1)]} opacity="0.5" />
            <Circle r="34" fill="none" stroke="rgba(200,220,255,0.4)" strokeWidth="2" />
          </AnimatedG>
        ) : (
          <AnimatedG animatedProps={animatedCelestialProps}>
            {Array.from({ length: 12 }, (_, i) => {
              const angle = (i * 30 * Math.PI) / 180;
              return (
                <Line
                  key={i}
                  x1={Math.cos(angle) * 38}
                  y1={Math.sin(angle) * 38}
                  x2={Math.cos(angle) * 52}
                  y2={Math.sin(angle) * 52}
                  stroke="rgba(255,220,80,0.6)"
                  strokeWidth={i % 2 === 0 ? 2.5 : 1.5}
                  strokeLinecap="round"
                />
              );
            })}
            <Circle r="32" fill="#FFD040" />
            <Circle r="28" fill="#FFDC60" />
            <Circle r="22" fill="#FFE880" opacity="0.8" />
          </AnimatedG>
        )}

        <G transform={`translate(${SCREEN_WIDTH * (340/390)}, 10)`} opacity="0.12">
          {Array.from({ length: 8 }, (_, i) => {
            const angle = (i * 45 * Math.PI) / 180;
            return (
              <Line
                key={i}
                x1="0" y1="0"
                x2={Math.cos(angle) * 30}
                y2={Math.sin(angle) * 30}
                stroke="white"
                strokeWidth="1"
              />
            );
          })}
          <Circle r="30" fill="none" stroke="white" strokeWidth="0.5" />
          <Circle r="20" fill="none" stroke="white" strokeWidth="0.5" />
        </G>

        {isMaghrib && (
          <G opacity="0.3">
            <Ellipse cx={SCREEN_WIDTH * (80/390)} cy="220" rx="60" ry="20" fill="#c2185b" />
            <Ellipse cx={SCREEN_WIDTH * (200/390)} cy="240" rx="90" ry="25" fill="#ad1457" />
            <Ellipse cx={SCREEN_WIDTH * (320/390)} cy="225" rx="70" ry="18" fill="#e91e63" />
          </G>
        )}

        <Path
          d={`M0 280 Q${SCREEN_WIDTH * (60/390)} 230 ${SCREEN_WIDTH * (130/390)} 250 Q${SCREEN_WIDTH * (180/390)} 265 ${SCREEN_WIDTH * (240/390)} 235 Q${SCREEN_WIDTH * (300/390)} 205 ${SCREEN_WIDTH * (350/390)} 240 Q${SCREEN_WIDTH * (370/390)} 255 ${SCREEN_WIDTH * (390/390)} 245 L${SCREEN_WIDTH} 320 L0 320 Z`}
          fill="#0c1220"
          opacity="0.95"
        />

        <G transform={`translate(${SCREEN_WIDTH * (160/390)}, 195)`} fill="#0c1220" opacity="0.97">
          <Ellipse cx="35" cy="15" rx="22" ry="18" />
          <Rect x="13" y="10" width="44" height="55" />
          <Rect x="0" y="20" width="10" height="45" />
          <Ellipse cx="5" cy="20" rx="5" ry="7" />
          <Line x1="5" y1="10" x2="5" y2="2" stroke="#0c1220" strokeWidth="2" />
          <Circle cx="5" cy="2" r="2" />
          <Rect x="60" y="20" width="10" height="45" />
          <Ellipse cx="65" cy="20" rx="5" ry="7" />
          <Line x1="65" y1="10" x2="65" y2="2" stroke="#0c1220" strokeWidth="2" />
          <Circle cx="65" cy="2" r="2" />
          <SvgText x="28" y="8" fill="#0c1220" fontSize="12">☽</SvgText>
        </G>

        <Rect width={SCREEN_WIDTH} height="320" fill="url(#horizonHaze)" />
      </Svg>

      <View className="absolute inset-0 px-5 pt-4 flex flex-col">
        <View className="flex-row items-start justify-between">
          <View>
            <Text className="text-[11px] tracking-[0.05em] text-white/70 font-sans">
              {islamicDate}
            </Text>
            <Text className="font-display text-[22px] font-semibold text-white mt-0.5">
              {timeStr}
            </Text>
          </View>
          <TouchableOpacity 
            className="h-[38px] w-[38px] rounded-full bg-white/10 border border-white/20 items-center justify-center"
            activeOpacity={0.7}
          >
            <Text className="text-sm">🔔</Text>
          </TouchableOpacity>
        </View>

        <Animated.View entering={FadeInUp.delay(200).duration(800)} className="mt-auto mb-10">
          <Text className="text-[12px] tracking-[0.12em] uppercase text-white/60 mb-1 font-sans">
            Assalāmu ʿAlaykum
          </Text>
          <Text className="font-display text-[26px] font-semibold text-white leading-tight">
            {name}
          </Text>
        </Animated.View>
      </View>
    </View>
  );
}
