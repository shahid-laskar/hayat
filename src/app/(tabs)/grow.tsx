import React from "react";
import { View, Text, ScrollView, TouchableOpacity, Dimensions } from "react-native";
import Svg, { Defs, LinearGradient, Stop, Rect, Circle } from "react-native-svg";
import { Flame, Target, Users, PenLine, CheckCircle2, ChevronRight, Trophy } from "lucide-react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const HABITS = [
  { id: "fajr", label: "Fajr on Time", points: 50, done: true, color: "#90b8ff" },
  { id: "quran", label: "Read 10 Verses", points: 30, done: true, color: "#c8aa64" },
  { id: "dhikr", label: "Morning Dhikr", points: 20, done: false, color: "#a78bfa" },
  { id: "workout", label: "15m Sunnah Walk", points: 40, done: false, color: "#6ee7b7" },
];

export default function GrowScreen() {
  return (
    <View className="flex-1 bg-[#0c1220]">
      {/* Background Gradient */}
      <View className="absolute top-0 left-0 right-0 h-64 overflow-hidden">
        <Svg width={SCREEN_WIDTH} height="256">
          <Defs>
            <LinearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#1e2d1a" stopOpacity="0.4" />
              <Stop offset="100%" stopColor="#0c1220" stopOpacity="0" />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#bgGrad)" />
        </Svg>
      </View>

      <ScrollView 
        className="flex-1" 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 120, paddingTop: 60 }}
      >
        {/* Header */}
        <View className="px-6 mb-8 flex-row justify-between items-center">
          <View>
            <Text className="text-[#64c864] text-[11px] font-sans font-bold tracking-[0.2em] uppercase mb-1">
              Level 12 • 4,250 XP
            </Text>
            <Text className="text-white font-display text-[32px] font-semibold">
              Grow
            </Text>
          </View>
          <TouchableOpacity className="h-12 w-12 rounded-full bg-white/5 border border-white/10 items-center justify-center">
            <Trophy size={22} color="#64c864" strokeWidth={1.5} />
          </TouchableOpacity>
        </View>

        {/* Streak Hero */}
        <View className="px-6 mb-10">
          <View className="bg-white/[0.03] border border-white/[0.07] rounded-[32px] p-6 flex-row items-center gap-6">
            <View className="w-16 h-16 rounded-full bg-[#ff7043]/10 border border-[#ff7043]/30 items-center justify-center">
              <Flame size={32} color="#ff7043" fill="#ff704333" />
            </View>
            <View className="flex-1">
              <Text className="text-white/40 text-[10px] font-sans font-bold uppercase tracking-widest mb-1">
                Current Streak
              </Text>
              <Text className="text-white font-display text-[28px] font-semibold">
                7 Days
              </Text>
              <Text className="text-[#ff7043] text-[11px] font-sans font-medium mt-0.5">
                Keep it up! 3 days to next reward.
              </Text>
            </View>
            <ChevronRight size={20} color="rgba(255,255,255,0.2)" />
          </View>
        </View>

        {/* Daily Habits */}
        <View className="px-6 mb-10">
          <View className="flex-row justify-between items-center mb-4 pl-1">
            <Text className="text-white/40 text-[10px] font-sans font-bold uppercase tracking-[0.2em]">
              Daily Habits
            </Text>
            <Text className="text-[#64c864] text-[11px] font-sans font-bold">
              2/4 Done
            </Text>
          </View>
          
          {HABITS.map((h) => (
            <TouchableOpacity
              key={h.id}
              activeOpacity={0.7}
              className={`flex-row items-center justify-between p-4 bg-white/[0.03] border border-white/[0.07] rounded-2xl mb-3 ${
                h.done ? "opacity-60" : ""
              }`}
            >
              <View className="flex-row items-center gap-4">
                <View className={`w-6 h-6 rounded-md items-center justify-center border ${
                  h.done ? "bg-[#64c864] border-[#64c864]" : "bg-white/5 border-white/10"
                }`}>
                  {h.done && <CheckCircle2 size={14} color="#0c1220" strokeWidth={3} />}
                </View>
                <View>
                  <Text className="text-white font-display text-[15px] font-medium">
                    {h.label}
                  </Text>
                  <Text style={{ color: h.color }} className="text-[10px] font-sans font-bold uppercase tracking-widest">
                    +{h.points} XP
                  </Text>
                </View>
              </View>
              <Target size={18} color="rgba(255,255,255,0.2)" />
            </TouchableOpacity>
          ))}
        </View>

        {/* Accountability Circles */}
        <View className="px-6 mb-10">
          <Text className="text-white/40 text-[10px] font-sans font-bold uppercase tracking-[0.2em] mb-4 pl-1">
            Accountability Circles
          </Text>
          
          <TouchableOpacity 
            activeOpacity={0.8}
            className="bg-[#1a2d1a] border border-[#64c864]/20 rounded-[24px] p-5 flex-row items-center gap-4"
          >
            <View className="w-12 h-12 rounded-full bg-[#64c864]/20 items-center justify-center">
              <Users size={24} color="#64c864" />
            </View>
            <View className="flex-1">
              <Text className="text-white font-display text-[16px] font-semibold">
                Fajr Warriors
              </Text>
              <Text className="text-[#64c864]/60 text-[12px] font-sans">
                12 active members • 85% group score
              </Text>
            </View>
            <ChevronRight size={18} color="rgba(255,255,255,0.2)" />
          </TouchableOpacity>
        </View>

        {/* Journal Prompt */}
        <View className="px-6">
          <TouchableOpacity 
            activeOpacity={0.8}
            className="bg-white/5 border border-white/10 rounded-[24px] p-6"
          >
            <View className="flex-row items-center gap-3 mb-4">
              <PenLine size={20} color="#c8aa64" />
              <Text className="text-[#c8aa64] text-[10px] font-sans font-bold uppercase tracking-widest">
                Daily Reflection
              </Text>
            </View>
            <Text className="text-white font-display text-[18px] font-medium leading-6 mb-4">
              What are three things you're grateful for today?
            </Text>
            <View className="bg-white/5 rounded-xl p-3">
              <Text className="text-white/20 text-[13px] font-sans">
                Write your thoughts here...
              </Text>
            </View>
          </TouchableOpacity>
        </View>

      </ScrollView>
    </View>
  );
}
