import { ScrollView, View, Text, TouchableOpacity } from "react-native";
import Animated, { FadeInUp } from "react-native-reanimated";
import { useRouter } from "expo-router";
import { useUserPrefs } from "../../core/store/prefs";
import { SkyHeader } from "../../components/shell/SkyHeader";
import { NextPrayerCard } from "../../components/cards/NextPrayerCard";
import { AyahCard } from "../../components/cards/AyahCard";
import { HadithCard } from "../../components/cards/HadithCard";
import { QuickToolsCard } from "../../components/cards/QuickToolsCard";
import { TriviaCard } from "../../components/cards/TriviaCard";

function TodayScreen() {
  const router = useRouter();
  const { reset } = useUserPrefs();

  const handleReset = () => {
    reset();
    router.replace("/onboarding");
  };

  return (
    <View className="flex-1 bg-[#0c1220]">
      <ScrollView 
        className="flex-1" 
        showsVerticalScrollIndicator={false}
        stickyHeaderIndices={[0]}
        contentContainerStyle={{ paddingBottom: 120 }}
      >
        <SkyHeader />
        
        <View style={{ paddingHorizontal: 16, marginTop: -30, gap: 14 }}>
          <Animated.View entering={FadeInUp.delay(100).duration(500)}>
            <NextPrayerCard />
          </Animated.View>
          
          <Animated.View entering={FadeInUp.delay(200).duration(500)}>
            <AyahCard />
          </Animated.View>
          
          <Animated.View entering={FadeInUp.delay(300).duration(500)}>
            <HadithCard />
          </Animated.View>
          
          <Animated.View entering={FadeInUp.delay(400).duration(500)}>
            <TriviaCard />
          </Animated.View>
          
          <Animated.View entering={FadeInUp.delay(500).duration(500)}>
            <QuickToolsCard />
          </Animated.View>

          <Animated.View 
            entering={FadeInUp.delay(600).duration(800)}
            className="mt-10 mb-8 items-center"
          >
            <View className="w-10 h-[1px] bg-white/10 mb-4" />
            <Text className="text-white/30 text-center font-italic text-[13px] leading-5 px-8 italic">
              "Hayat — Your Companion for a Balanced Deen and Dunya"
            </Text>
            <TouchableOpacity 
              onPress={handleReset}
              className="mt-6 px-5 py-2 border border-white/5 rounded-full bg-red-500/10"
            >
              <Text className="text-red-400 text-[9px] font-sans font-bold uppercase tracking-[0.2em]">
                Dev: Reset Onboarding
              </Text>
            </TouchableOpacity>
            
            <TouchableOpacity className="mt-4 px-5 py-2 border border-white/5 rounded-full">
              <Text className="text-white/20 text-[9px] font-sans font-bold uppercase tracking-[0.2em]">
                v1.0.0 Stable
              </Text>
            </TouchableOpacity>
          </Animated.View>
        </View>
      </ScrollView>
    </View>
  );
}

export default TodayScreen;
