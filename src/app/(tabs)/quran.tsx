import React from "react";
import { View, Text, ScrollView, TouchableOpacity, TextInput, Dimensions } from "react-native";
import Svg, { Defs, LinearGradient, Stop, Rect, Circle } from "react-native-svg";
import { Search, BookOpen, Bookmark, Star, ChevronRight } from "lucide-react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const SURAHS = [
  { id: 1, name: "Al-Fatihah", arabic: "الفاتحة", verses: 7, type: "Makki", color: "#c8aa64" },
  { id: 2, name: "Al-Baqarah", arabic: "البقرة", verses: 286, type: "Madani", color: "#90b8ff" },
  { id: 3, name: "Ali 'Imran", arabic: "آل عمران", verses: 200, type: "Madani", color: "#64c864" },
  { id: 4, name: "An-Nisa'", arabic: "النساء", verses: 176, type: "Madani", color: "#a064dc" },
];

export default function QuranScreen() {
  return (
    <View className="flex-1 bg-[#0c1220]">
      {/* Background Gradient */}
      <View className="absolute top-0 left-0 right-0 h-64 overflow-hidden">
        <Svg width={SCREEN_WIDTH} height="256">
          <Defs>
            <LinearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#2d1a3e" stopOpacity="0.4" />
              <Stop offset="100%" stopColor="#0c1220" stopOpacity="0" />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill="url(#bgGrad)" />
        </Svg>
      </View>

      <View className="flex-1 px-6 pt-16">
        <View className="flex-row justify-between items-end mb-6">
          <View>
            <Text className="text-[#c8aa64] text-[11px] font-sans font-bold tracking-[0.2em] uppercase mb-1">
              The Noble Quran
            </Text>
            <Text className="text-white font-display text-[32px] font-semibold">
              Read
            </Text>
          </View>
          <TouchableOpacity className="mb-1">
            <Bookmark size={24} color="rgba(255,255,255,0.4)" strokeWidth={1.5} />
          </TouchableOpacity>
        </View>

        {/* Search Bar */}
        <View className="flex-row items-center bg-white/5 border border-white/10 rounded-2xl px-4 py-3 mb-8">
          <Search size={20} color="rgba(255,255,255,0.3)" />
          <TextInput 
            placeholder="Search Surah, Verse, or Topic..."
            placeholderTextColor="rgba(255,255,255,0.2)"
            className="flex-1 ml-3 text-white font-sans text-[15px]"
          />
        </View>

        <ScrollView className="flex-1" showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: 120 }}>
          {/* Last Read Card */}
          <TouchableOpacity 
            activeOpacity={0.9}
            className="bg-[#c8aa64]/10 border border-[#c8aa64]/30 rounded-[24px] p-6 mb-8 overflow-hidden"
          >
            <View className="flex-row justify-between items-start">
              <View>
                <View className="flex-row items-center gap-2 mb-3">
                  <BookOpen size={16} color="#c8aa64" />
                  <Text className="text-[#c8aa64] text-[10px] font-sans font-bold uppercase tracking-widest">
                    Last Read
                  </Text>
                </View>
                <Text className="text-white font-display text-[20px] font-semibold mb-1">
                  Al-Baqarah
                </Text>
                <Text className="text-white/40 text-[12px] font-sans">
                  Ayah 142 • Juz 2
                </Text>
              </View>
              <View className="w-12 h-12 rounded-full bg-[#c8aa64]/20 items-center justify-center">
                <Text className="text-[20px]">📖</Text>
              </View>
            </View>
            
            <View className="mt-6 flex-row items-center justify-between">
              <View className="flex-1 h-[3px] bg-white/5 rounded-full mr-4">
                <View className="w-[45%] h-full bg-[#c8aa64] rounded-full" />
              </View>
              <Text className="text-[#c8aa64] text-[11px] font-sans font-bold">
                45%
              </Text>
            </View>
          </TouchableOpacity>

          {/* Surah List */}
          <Text className="text-white/40 text-[10px] font-sans font-bold uppercase tracking-[0.2em] mb-4 pl-1">
            All Surahs
          </Text>

          {SURAHS.map((s) => (
            <TouchableOpacity
              key={s.id}
              activeOpacity={0.7}
              className="flex-row items-center justify-between p-4 bg-white/[0.03] border border-white/[0.07] rounded-2xl mb-3"
            >
              <View className="flex-row items-center gap-4">
                <View 
                  className="w-10 h-10 rounded-full items-center justify-center border border-white/10 bg-white/5"
                >
                  <Text className="text-white/60 text-[12px] font-sans font-bold">
                    {s.id}
                  </Text>
                </View>
                <View>
                  <Text className="text-white font-display text-[16px] font-semibold">
                    {s.name}
                  </Text>
                  <Text className="text-white/30 text-[11px] font-sans">
                    {s.type} • {s.verses} Verses
                  </Text>
                </View>
              </View>
              
              <View className="items-end">
                <Text className="text-[#c8aa64] font-arabic text-[18px]">
                  {s.arabic}
                </Text>
                <ChevronRight size={14} color="rgba(255,255,255,0.2)" className="mt-1" />
              </View>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>
    </View>
  );
}
