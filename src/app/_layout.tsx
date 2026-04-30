import "../../global.css";
import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import * as SplashScreen from "expo-splash-screen";
import { 
  useFonts, 
  Inter_400Regular, 
  Inter_500Medium, 
  Inter_600SemiBold 
} from "@expo-google-fonts/inter";
import { 
  Fraunces_400Regular, 
  Fraunces_600SemiBold, 
  Fraunces_700Bold 
} from "@expo-google-fonts/fraunces";
import { Amiri_400Regular, Amiri_700Bold } from "@expo-google-fonts/amiri";
import { 
  CormorantGaramond_400Regular, 
  CormorantGaramond_600SemiBold, 
  CormorantGaramond_700Bold,
  CormorantGaramond_400Regular_Italic
} from "@expo-google-fonts/cormorant-garamond";
import { 
  DMSans_400Regular, 
  DMSans_500Medium, 
  DMSans_700Bold 
} from "@expo-google-fonts/dm-sans";
import { useEffect } from "react";
import { View } from "react-native";

// Keep the splash screen visible while we fetch resources
SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    Inter: Inter_400Regular,
    "Inter-Medium": Inter_500Medium,
    "Inter-SemiBold": Inter_600SemiBold,
    Fraunces: Fraunces_400Regular,
    "Fraunces-SemiBold": Fraunces_600SemiBold,
    "Fraunces-Bold": Fraunces_700Bold,
    Amiri: Amiri_400Regular,
    "Amiri-Bold": Amiri_700Bold,
    Cormorant: CormorantGaramond_400Regular,
    "Cormorant-SemiBold": CormorantGaramond_600SemiBold,
    "Cormorant-Bold": CormorantGaramond_700Bold,
    "Cormorant-Italic": CormorantGaramond_400Regular_Italic,
    DMSans: DMSans_400Regular,
    "DMSans-Medium": DMSans_500Medium,
    "DMSans-Bold": DMSans_700Bold,
  });

  useEffect(() => {
    if (loaded || error) {
      SplashScreen.hideAsync();
    }
  }, [loaded, error]);

  if (!loaded && !error) {
    return null;
  }

  return (
    <View style={{ flex: 1, backgroundColor: "#0c1220" }}>
      <StatusBar style="light" />
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </View>
  );
}
