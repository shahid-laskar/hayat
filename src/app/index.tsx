import { Redirect } from "expo-router";
import { useUserPrefs } from "../core/store/prefs";

export default function Index() {
  const onboarded = useUserPrefs((s) => s.onboarded);

  if (onboarded) {
    return <Redirect href="/today" />;
  }

  return <Redirect href="/onboarding" />;
}
