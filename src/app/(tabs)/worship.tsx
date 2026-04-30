import React from "react";
import { View, Text, ScrollView, TouchableOpacity, Dimensions } from "react-native";
import Svg, { Defs, LinearGradient, Stop, Rect, Circle, Path } from "react-native-svg";
import { Compass, Bell, CheckCircle2, ChevronRight, Fingerprint } from "lucide-react-native";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

const PRAYERS = [
  { name: "Fajr", time: "05:12 AM", status: "passed", icon: "🌄" },
  { name: "Sunrise", time: "06:45 AM", status: "passed", icon: "☀️" },
  { name: "Dhuhr", time: "12:30 PM", status: "active", icon: "☀️" },
  { name: "Asr", time: "03:45 PM", status: "upcoming", icon: "🌤️" },
  { name: "Maghrib", time: "06:15 PM", status: "upcoming", icon: "🌅" },
  { name: "Isha", time: "07:45 PM", status: "upcoming", icon: "🌙" },
];

export default function WorshipScreen() {
  return (
    <View className="flex-1 bg-[#0c1220]">
      {/* Background Glow */}
      <View className="absolute top-0 left-0 right-0 h-64 overflow-hidden">
        <Svg width={SCREEN_WIDTH} height="256">
          <Defs>
            <LinearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#1e3a5f" stopOpacity="0.4" />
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
            <Text className="text-[#c8aa64] text-[11px] font-sans font-bold tracking-[0.2em] uppercase mb-1">
              12 Dhu al-Qiʿdah 1447
            </Text>
            <Text className="text-white font-display text-[32px] font-semibold">
              Worship
            </Text>
          </View>
          <TouchableOpacity className="h-12 w-12 rounded-full bg-white/5 border border-white/10 items-center justify-center">
            <Compass size={22} color="#c8aa64" strokeWidth={1.5} />
          </TouchableOpacity>
        </View>

        {/* Prayer List */}
        <View className="px-6 mb-10">
          <View className="bg-white/[0.03] border border-white/[0.07] rounded-[24px] overflow-hidden">
            <View className="p-5 border-b border-white/[0.05] flex-row justify-between items-center">
              <Text className="text-white/60 text-[10px] font-sans font-bold uppercase tracking-widest">
                Prayer Times
              </Text>
              <TouchableOpacity className="flex-row items-center gap-1">
                <Text className="text-[#c8aa64] text-[10px] font-sans font-bold uppercase tracking-widest">
                  Settings
                </Text>
                <ChevronRight size={12} color="#c8aa64" />
              </TouchableOpacity>
            </View>

            <View className="p-3">
              {PRAYERS.map((p, i) => {
                const isActive = p.status === "active";
                const isPassed = p.status === "passed";
                
                return (
                  <TouchableOpacity
                    key={p.name}
                    activeOpacity={0.7}
                    className={`flex-row items-center justify-between p-4 rounded-2xl mb-1 ${
                      isActive ? "bg-[#c8aa64]/10 border border-[#c8aa64]/30" : ""
                    }`}
                  >
                    <View className="flex-row items-center gap-4">
                      <Text className="text-[20px]">{p.icon}</Text>
                      <View>
                        <Text className={`text-[15px] font-display font-semibold ${
                          isActive ? "text-[#fff8e1]" : "text-white/80"
                        }`}>
                          {p.name}
                        </Text>
                        <Text className="text-white/40 text-[11px] font-sans">
                          {p.time}
                        </Text>
                      </View>
                    </View>
                    
                    <View className="flex-row items-center gap-3">
                      <Bell size={14} color={isActive ? "#c8aa64" : "rgba(255,255,255,0.2)"} />
                      <View className={`w-8 h-8 rounded-full items-center justify-center border ${
                        isPassed 
                          ? "bg-[#64c864]/20 border-[#64c864]/40" 
                          : "bg-white/5 border-white/10"
                      }`}>
                        {isPassed ? (
                          <CheckCircle2 size={16} color="#64c864" />
                        ) : (
                          <View className={`w-1.5 h-1.5 rounded-full ${
                            isActive ? "bg-[#c8aa64]" : "bg-white/20"
                          }`} />
                        )}
                      </View>
                    </View>
                  </TouchableOpacity>
                );
              })}
            </View>
          </View>
        </View>

        {/* Dhikr Section */}
        <View className="px-6">
          <Text className="text-white/40 text-[10px] font-sans font-bold uppercase tracking-[0.2em] mb-4 pl-1">
            Tasbīḥ Counter
          </Text>
          
          <View 
            className="bg-[#1e1228] border border-[#a064dc]/20 rounded-[32px] p-8 items-center"
            style={{ 
              shadowColor: "#a064dc",
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.1,
              shadowRadius: 20
            }}
          >
            <Text className="text-[#b478ff] text-[10px] font-sans font-bold uppercase tracking-widest mb-2">
              Current Session
            </Text>
            <Text className="text-white font-display text-[64px] font-light mb-8">
              33
            </Text>
            
            <TouchableOpacity 
              activeOpacity={0.8}
              className="w-24 h-24 rounded-full bg-[#a064dc]/20 border border-[#a064dc]/40 items-center justify-center mb-6"
              style={{ elevation: 10 }}
            >
              <Fingerprint size={40} color="#b478ff" strokeWidth={1} />
            </TouchableOpacity>
            
            <Text className="text-white/60 text-[13px] font-italic italic">
              "Subḥān-Allāh"
            </Text>
            
            <View className="flex-row gap-6 mt-8">
              <TouchableOpacity className="items-center">
                <Text className="text-[#b478ff]/40 text-[10px] font-sans font-bold uppercase tracking-widest mb-1">
                  Target
                </Text>
                <Text className="text-white/80 font-display text-[18px]">100</Text>
              </TouchableOpacity>
              <View className="w-[1px] h-10 bg-white/5" />
              <TouchableOpacity className="items-center">
                <Text className="text-[#b478ff]/40 text-[10px] font-sans font-bold uppercase tracking-widest mb-1">
                  History
                </Text>
                <Text className="text-white/80 font-display text-[18px]">2.4k</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

      </ScrollView>
    </View>
  );
}
