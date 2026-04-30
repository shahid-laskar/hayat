import React from "react";
import { View, Text, ScrollView, TouchableOpacity, Dimensions } from "react-native";
import Svg, { Defs, LinearGradient, Stop, Rect, Circle } from "react-native-svg";
import { Settings, LogOut, ShieldCheck, CreditCard, Bell, HelpCircle, ChevronRight, Share2, Award } from "lucide-react-native";
import { useRouter } from "expo-router";
import { useUserPrefs } from "../../core/store/prefs";

const { width: SCREEN_WIDTH } = Dimensions.get("window");

export default function MeScreen() {
  const router = useRouter();
  const { name, reset } = useUserPrefs();

  const handleReset = () => {
    reset();
    router.replace("/onboarding");
  };

  return (
    <View className="flex-1 bg-[#0c1220]">
      {/* Background Gradient */}
      <View className="absolute top-0 left-0 right-0 h-64 overflow-hidden">
        <Svg width={SCREEN_WIDTH} height="256">
          <Defs>
            <LinearGradient id="bgGrad" x1="0" y1="0" x2="0" y2="1">
              <Stop offset="0%" stopColor="#1a1a2e" stopOpacity="0.4" />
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
        {/* Profile Header */}
        <View className="px-6 mb-10 items-center">
          <View className="relative">
            <View className="w-24 h-24 rounded-full bg-white/5 border-2 border-[#c8aa64] items-center justify-center mb-4">
              <Text style={{ fontSize: 42 }}>🧔</Text>
            </View>
            <View className="absolute bottom-4 right-0 bg-[#c8aa64] w-7 h-7 rounded-full border-2 border-[#0c1220] items-center justify-center">
              <ShieldCheck size={14} color="#0c1220" strokeWidth={3} />
            </View>
          </View>
          <Text className="text-white font-display text-[28px] font-semibold">
            {name}
          </Text>
          <Text className="text-[#c8aa64] text-[12px] font-sans font-bold uppercase tracking-widest mt-1">
            Premium Member
          </Text>
        </View>

        {/* Stats Grid */}
        <View className="px-6 mb-10 flex-row gap-3">
          <View className="flex-1 bg-white/[0.03] border border-white/[0.07] rounded-2xl p-4 items-center">
            <Text className="text-white/40 text-[10px] font-sans font-bold uppercase tracking-widest mb-1">
              Prayers
            </Text>
            <Text className="text-white font-display text-[20px] font-semibold">1,240</Text>
          </View>
          <View className="flex-1 bg-white/[0.03] border border-white/[0.07] rounded-2xl p-4 items-center">
            <Text className="text-white/40 text-[10px] font-sans font-bold uppercase tracking-widest mb-1">
              Verses
            </Text>
            <Text className="text-white font-display text-[20px] font-semibold">856</Text>
          </View>
          <View className="flex-1 bg-white/[0.03] border border-white/[0.07] rounded-2xl p-4 items-center">
            <Text className="text-white/40 text-[10px] font-sans font-bold uppercase tracking-widest mb-1">
              XP
            </Text>
            <Text className="text-white font-display text-[20px] font-semibold">4.2k</Text>
          </View>
        </View>

        {/* Premium Banner */}
        <View className="px-6 mb-10">
          <TouchableOpacity 
            activeOpacity={0.9}
            className="bg-[#c8aa64] rounded-[24px] p-5 flex-row items-center justify-between overflow-hidden"
          >
            <View className="flex-row items-center gap-4">
              <View className="w-10 h-10 rounded-full bg-white/20 items-center justify-center">
                <Award size={22} color="white" />
              </View>
              <View>
                <Text className="text-white font-display text-[16px] font-bold">
                  Hayat Pro active
                </Text>
                <Text className="text-white/80 text-[11px] font-sans">
                  Expires in 12 months • Manage
                </Text>
              </View>
            </View>
            <ChevronRight size={20} color="white" />
          </TouchableOpacity>
        </View>

        {/* Settings List */}
        <View className="px-6 mb-10">
          <Text className="text-white/40 text-[10px] font-sans font-bold uppercase tracking-[0.2em] mb-4 pl-1">
            General
          </Text>
          
          <View className="bg-white/[0.03] border border-white/[0.07] rounded-[24px] overflow-hidden">
            {[
              { icon: Bell, label: "Notifications", color: "#90b8ff" },
              { icon: CreditCard, label: "Subscription", color: "#c8aa64" },
              { icon: Share2, label: "Invite Friends", color: "#64c864" },
              { icon: HelpCircle, label: "Support & FAQ", color: "#a064dc" },
            ].map((item, i) => (
              <TouchableOpacity
                key={item.label}
                activeOpacity={0.7}
                className={`flex-row items-center justify-between p-4 px-5 ${
                  i !== 3 ? "border-b border-white/5" : ""
                }`}
              >
                <View className="flex-row items-center gap-4">
                  <item.icon size={20} color={item.color} strokeWidth={1.5} />
                  <Text className="text-white/80 font-sans text-[15px]">
                    {item.label}
                  </Text>
                </View>
                <ChevronRight size={16} color="rgba(255,255,255,0.2)" />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Danger Zone */}
        <View className="px-6 mb-10">
          <Text className="text-white/40 text-[10px] font-sans font-bold uppercase tracking-[0.2em] mb-4 pl-1">
            System
          </Text>
          <TouchableOpacity
            onPress={handleReset}
            className="flex-row items-center justify-between p-5 bg-white/5 border border-white/10 rounded-[24px]"
          >
            <View className="flex-row items-center gap-4">
              <LogOut size={20} color="#ff7043" strokeWidth={1.5} />
              <Text className="text-[#ff7043] font-sans text-[15px]">
                Reset All Progress
              </Text>
            </View>
            <ChevronRight size={16} color="#ff704333" />
          </TouchableOpacity>
        </View>

        <Text className="text-white/20 text-center text-[10px] font-sans font-bold uppercase tracking-[0.2em]">
          Hayat v1.0.0 Stable Build
        </Text>
      </ScrollView>
    </View>
  );
}
