import { Tabs } from "expo-router";
import { BottomTabBar } from "../../components/shell/BottomTabBar";

export default function TabsLayout() {
  return (
    <Tabs
      tabBar={(props) => <BottomTabBar {...props} />}
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
      }}
    >
      <Tabs.Screen name="today" />
      <Tabs.Screen name="worship" />
      <Tabs.Screen name="quran" />
      <Tabs.Screen name="grow" />
      <Tabs.Screen name="me" />
    </Tabs>
  );
}
