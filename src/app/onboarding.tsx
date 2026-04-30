import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { cssInterop } from "nativewind";
import { useRouter } from "expo-router";
import { useUserPrefs } from "../core/store/prefs";
import { THEMES, type ThemeId } from "../theme/themes";
import { MosqueArt, QuranArt, WellnessArt, HabitsArt, FamilyArt } from "../components/art/OnboardingArt";
import { ChevronRight, ChevronLeft, Check, MapPin } from "lucide-react-native";

cssInterop(SafeAreaView, { className: "style" });

// ── Islamic Design Tokens ──────────────────────────────────────
const C = {
  gold: "#C9A84C",
  goldL: "#E8CC80",
  goldD: "#8B6914",
  cream: "#FAF6EE",
  ink: "#1A1208",
  inkL: "#3D2E10",
  sage: "#4A7C59",
  rose: "#B85C5C",
  dusk: "#3B2458",
  sky: "#1E3A5F",
  bg: "#F5EFE3",
  white: "#FFFFFF",
  muted: "#8B7D65",
};

const SPLASH_FEATURES = [
  { icon: "🕌", label: "Prayer Times", color: C.sky },
  { icon: "📖", label: "Holy Quran", color: C.dusk },
  { icon: "🌙", label: "Ramadan Mode", color: C.goldD },
  { icon: "💪", label: "Wellness", color: C.sage },
  { icon: "🍽️", label: "Halal Meals", color: C.rose },
  { icon: "📓", label: "Journal", color: C.sky },
  { icon: "👶", label: "Parenting", color: C.sage },
  { icon: "💰", label: "Finance", color: C.goldD },
  { icon: "🤲", label: "Charity", color: C.rose },
  { icon: "🏆", label: "Streaks", color: C.dusk },
];

const SLIDES = [
  { id: "prayer", tag: "PRAYER & WORSHIP", title: "Pray On Time,\nEvery Time", subtitle: "Smart Adhan alerts, Qibla compass, Fajr alarm & full prayer tracking.", Art: MosqueArt, accent: "#7EB8F7", bgColors: ["#0D1B2A", "#1E3A5F", "#2D5986"] },
  { id: "quran", tag: "QURAN & DHIKR", title: "Live With\nthe Quran", subtitle: "Read, listen & memorise. Full Arabic with translations, tafsir and recitation tracking.", Art: QuranArt, accent: C.goldL, bgColors: ["#1A1208", "#3D2E10", "#6B4C1A"] },
  { id: "wellness", tag: "WELLNESS & HEALTH", title: "Body, Mind\n& Soul", subtitle: "Islamic-aligned workouts, halal meal planner and daily Sunnah health habits.", Art: WellnessArt, accent: "#7DD4A0", bgColors: ["#0F1F14", "#1E3D26", "#2E5C3A"] },
  { id: "habits", tag: "HABITS & GROWTH", title: "Build Habits\nThat Last", subtitle: "Streak tracking, Islamic quiz challenges, gamification and daily reminders.", Art: HabitsArt, accent: "#C8A4F8", bgColors: ["#1E0D2E", "#3B1A58", "#5C2A85"] },
  { id: "family", tag: "FAMILY & FINANCE", title: "Raise the\nNext Generation", subtitle: "Children's Islamic learning, parenting guides, family journal and finance.", Art: FamilyArt, accent: "#F4A4A4", bgColors: ["#2A0D0D", "#581A1A", "#852A2A"] },
];

const GOALS = [
  { id: "prayer", icon: "🕌", label: "Pray 5 on time", color: C.sky },
  { id: "quran", icon: "📖", label: "Read Quran daily", color: C.goldD },
  { id: "dhikr", icon: "📿", label: "Daily Dhikr", color: C.dusk },
  { id: "fast", icon: "🌙", label: "Track fasting", color: C.dusk },
  { id: "workout", icon: "💪", label: "Islamic workout", color: C.sage },
  { id: "meals", icon: "🍽️", label: "Halal meal plan", color: C.rose },
  { id: "journal", icon: "📓", label: "Journal daily", color: C.sky },
  { id: "charity", icon: "🤲", label: "Give charity", color: C.rose },
  { id: "finance", icon: "💰", label: "Halal finance", color: C.goldD },
  { id: "kids", icon: "👶", label: "Kids learning", color: C.sage },
];

const TOOLS = [
  { id: "qibla", icon: "🧭", label: "Qibla" },
  { id: "tasbeeh", icon: "📿", label: "Tasbeeh" },
  { id: "dua", icon: "🤲", label: "Du'as" },
  { id: "quiz", icon: "🎯", label: "Quiz" },
  { id: "names", icon: "✨", label: "99 Names" },
  { id: "hijri", icon: "🗓️", label: "Hijri" },
  { id: "zakat", icon: "💰", label: "Zakat" },
  { id: "sleep", icon: "🌙", label: "Sleep" },
];

type Phase = "splash" | "slide" | "name" | "gender" | "goals" | "tools" | "location" | "theme" | "done";

export default function Onboarding() {
  const router = useRouter();
  const { name, gender, goals, tools, city, theme, setPartial } = useUserPrefs();
  const [phase, setPhase] = useState<Phase>("splash");
  const [slideIdx, setSlideIdx] = useState(0);

  const setupOrder: Phase[] = ["name", "gender", "goals", "tools", "location", "theme"];
  const setupIndex = setupOrder.indexOf(phase);

  function next() {
    if (phase === "splash") return setPhase("slide");
    if (phase === "slide") {
      if (slideIdx < SLIDES.length - 1) return setSlideIdx((i) => i + 1);
      return setPhase("name");
    }
    const i = setupOrder.indexOf(phase);
    if (i >= 0 && i < setupOrder.length - 1) return setPhase(setupOrder[i + 1]);
    setPartial({ onboarded: true });
    setPhase("done");
  }

  function back() {
    if (phase === "slide") {
      if (slideIdx > 0) return setSlideIdx((i) => i - 1);
      return setPhase("splash");
    }
    const i = setupOrder.indexOf(phase);
    if (i > 0) return setPhase(setupOrder[i - 1]);
    if (i === 0) return setPhase("slide");
  }

  function toggle(arr: string[], id: string) {
    return arr.includes(id) ? arr.filter((x) => x !== id) : [...arr, id];
  }

  return (
    <SafeAreaView className="flex-1" style={{ backgroundColor: C.ink }}>
      <View className="flex-1 relative overflow-hidden">

        {/* ── Top bar with back + progress ── */}
        {phase !== "splash" && phase !== "done" && (
          <View className="absolute top-4 left-4 right-4 z-20 flex-row items-center gap-3">
            <TouchableOpacity
              onPress={back}
              style={{ backgroundColor: "rgba(255,255,255,0.12)", borderColor: "rgba(201,168,76,0.3)", borderWidth: 1 }}
              className="h-9 w-9 rounded-full items-center justify-center"
            >
              <ChevronLeft size={16} color={C.goldL} />
            </TouchableOpacity>
            {phase === "slide" ? (
              <View className="flex-1 flex-row gap-1.5">
                {SLIDES.map((_, i) => (
                  <View
                    key={i}
                    style={{ backgroundColor: i === slideIdx ? C.gold : "rgba(255,255,255,0.15)", height: 3 }}
                    className="flex-1 rounded-full"
                  />
                ))}
              </View>
            ) : (
              <View className="flex-1 flex-row gap-1.5">
                {setupOrder.map((_, i) => (
                  <View
                    key={i}
                    style={{ backgroundColor: i <= setupIndex ? C.gold : "rgba(255,255,255,0.15)", height: 3 }}
                    className="flex-1 rounded-full"
                  />
                ))}
              </View>
            )}
          </View>
        )}

        {/* ══════════ SPLASH ══════════ */}
        {phase === "splash" && (
          <View key="splash" className="flex-1 items-center px-6 pt-14 pb-8" style={{ backgroundColor: C.bg }}>
            {/* Bismillah */}
            <Text style={{ fontFamily: "Amiri", fontSize: 26, color: C.gold, letterSpacing: 1 }} className="text-center">
              بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
            </Text>
            <Text style={{ fontSize: 11, color: C.muted, letterSpacing: 2, textTransform: "uppercase" }} className="mt-1 text-center font-sans">
              In the name of Allah, the Most Gracious, the Most Merciful
            </Text>

            {/* Logo */}
            <View className="mt-10 items-center">
              <View
                style={{ width: 80, height: 80, borderRadius: 24, backgroundColor: C.gold }}
                className="items-center justify-center mb-4"
              >
                <Text style={{ fontSize: 36 }}>🕌</Text>
              </View>
              <Text style={{ fontFamily: "Fraunces-Bold", fontSize: 36, color: C.ink }} className="text-center">
                Hayat
              </Text>
              <Text style={{ fontSize: 12, color: C.gold, letterSpacing: 3, textTransform: "uppercase" }} className="mt-1.5 font-sans text-center">
                The Muslim Superapp
              </Text>
            </View>

            {/* Feature Grid */}
            <View className="flex-row flex-wrap justify-center gap-3 mt-10 w-full" style={{ maxWidth: 340 }}>
              {SPLASH_FEATURES.map((f) => (
                <View
                  key={f.label}
                  style={{ width: "17%", aspectRatio: 1, borderRadius: 14, backgroundColor: `${f.color}18`, borderColor: `${f.color}30`, borderWidth: 1 }}
                  className="items-center justify-center"
                >
                  <Text style={{ fontSize: 22 }}>{f.icon}</Text>
                  <Text style={{ fontSize: 9, color: C.muted, marginTop: 3 }} className="text-center">{f.label}</Text>
                </View>
              ))}
            </View>

            {/* CTA */}
            <View className="mt-auto w-full">
              <TouchableOpacity
                onPress={next}
                style={{ backgroundColor: C.gold, height: 56, borderRadius: 16 }}
                className="w-full items-center justify-center"
              >
                <Text style={{ color: C.white, fontWeight: "600", fontSize: 16 }} className="font-sans">Begin Your Journey</Text>
              </TouchableOpacity>
              <Text style={{ fontSize: 13, color: C.muted }} className="mt-4 text-center font-sans">
                Already have an account? <Text style={{ color: C.goldD, fontWeight: "600" }}>Sign in</Text>
              </Text>
            </View>
          </View>
        )}

        {/* ══════════ SLIDES ══════════ */}
        {phase === "slide" && (() => {
          const s = SLIDES[slideIdx];
          const Art = s.Art;
          return (
            <View key={s.id} className="flex-1 px-6 pt-24 pb-8" style={{ backgroundColor: s.bgColors[0] }}>
              {/* Tag pill */}
              <View style={{ backgroundColor: `${s.accent}20`, borderColor: `${s.accent}40`, borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 4, alignSelf: "flex-start" }}>
                <Text style={{ fontSize: 9, color: s.accent, letterSpacing: 2, fontWeight: "700" }}>{s.tag}</Text>
              </View>

              <Text style={{ fontFamily: "Fraunces-Bold", fontSize: 38, color: "#fff", lineHeight: 42, marginTop: 16 }}>
                {s.title}
              </Text>
              <Text style={{ fontSize: 15, color: "rgba(255,255,255,0.55)", lineHeight: 24, marginTop: 12 }} className="font-sans">
                {s.subtitle}
              </Text>

              <View className="my-6 flex-1 items-center justify-center">
                <Art accent={s.accent} />
              </View>

              {/* Dots */}
              <View className="flex-row items-center gap-2 mb-4">
                {SLIDES.map((_, i) => (
                  <View key={i} style={{ width: i === slideIdx ? 28 : 6, height: 6, borderRadius: 3, backgroundColor: i === slideIdx ? s.accent : "rgba(255,255,255,0.2)" }} />
                ))}
              </View>

              <TouchableOpacity
                onPress={next}
                style={{ backgroundColor: s.accent, height: 52, borderRadius: 26 }}
                className="w-full items-center justify-center flex-row gap-2"
              >
                <Text style={{ color: s.bgColors[0], fontWeight: "700", fontSize: 15 }} className="font-sans">
                  {slideIdx < SLIDES.length - 1 ? "Next" : "Get Started"}
                </Text>
                <ChevronRight size={18} color={s.bgColors[0]} />
              </TouchableOpacity>
            </View>
          );
        })()}

        {/* ══════════ NAME ══════════ */}
        {phase === "name" && (
          <SetupShell eyebrow="STEP 1 OF 6" title="Assalāmu ʿAlaykum!" subtitle="What should we call you?" canNext={name.trim().length > 0} onNext={next}>
            <TextInput
              autoFocus
              value={name}
              onChangeText={(text) => setPartial({ name: text })}
              placeholder="Enter your name…"
              placeholderTextColor="rgba(232,204,128,0.4)"
              style={{ height: 60, borderRadius: 16, backgroundColor: "rgba(255,255,255,0.08)", borderColor: "rgba(201,168,76,0.25)", borderWidth: 1.5, paddingHorizontal: 20, fontFamily: "Fraunces", fontSize: 22, color: "#fff" }}
            />
          </SetupShell>
        )}

        {/* ══════════ GENDER ══════════ */}
        {phase === "gender" && (
          <SetupShell eyebrow="STEP 2 OF 6" title="Tell Us About You" subtitle="We'll personalise your Hayat experience." canNext={!!gender} onNext={next}>
            <View className="flex-row gap-3">
              {([{ id: "male", icon: "🧔", label: "Brother" }, { id: "female", icon: "🧕", label: "Sister" }] as const).map((g) => (
                <TouchableOpacity
                  key={g.id}
                  onPress={() => setPartial({ gender: g.id })}
                  style={{
                    flex: 1, height: 120, borderRadius: 20,
                    borderWidth: 2,
                    borderColor: gender === g.id ? C.gold : "rgba(255,255,255,0.1)",
                    backgroundColor: gender === g.id ? `${C.gold}18` : "rgba(255,255,255,0.04)",
                  }}
                  className="items-center justify-center gap-2"
                >
                  <Text style={{ fontSize: 36 }}>{g.icon}</Text>
                  <Text style={{ fontSize: 15, fontWeight: "600", color: gender === g.id ? C.goldL : "rgba(255,255,255,0.6)" }}>{g.label}</Text>
                </TouchableOpacity>
              ))}
            </View>
          </SetupShell>
        )}

        {/* ══════════ GOALS ══════════ */}
        {phase === "goals" && (
          <SetupShell
            eyebrow="STEP 3 OF 6"
            title="Your Daily Goals"
            subtitle="Pick the habits you want to build. Track progress and earn streaks."
            canNext={goals.length > 0}
            onNext={next}
            nextLabel={`Continue${goals.length > 0 ? ` (${goals.length} selected)` : ""}`}
          >
            <ScrollView className="flex-1" contentContainerStyle={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
              {GOALS.map((g) => {
                const active = goals.includes(g.id);
                return (
                  <TouchableOpacity
                    key={g.id}
                    onPress={() => setPartial({ goals: toggle(goals, g.id) })}
                    style={{
                      width: "48.5%", height: 60, borderRadius: 16,
                      borderWidth: 2,
                      borderColor: active ? g.color : "rgba(255,255,255,0.08)",
                      backgroundColor: active ? `${g.color}18` : "rgba(255,255,255,0.04)",
                      paddingHorizontal: 14,
                    }}
                    className="flex-row items-center gap-3"
                  >
                    <Text style={{ fontSize: 22 }}>{g.icon}</Text>
                    <Text style={{ fontSize: 13, fontWeight: active ? "600" : "400", color: active ? "#fff" : "rgba(255,255,255,0.55)", flex: 1 }}>{g.label}</Text>
                    {active && <Check size={14} color={g.color} />}
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </SetupShell>
        )}

        {/* ══════════ TOOLS ══════════ */}
        {phase === "tools" && (
          <SetupShell eyebrow="STEP 4 OF 6" title="Quick Access Tools" subtitle="Pin your favourite tools for instant access." canNext={tools.length > 0} onNext={next}>
            <View className="flex-row flex-wrap gap-3">
              {TOOLS.map((t) => {
                const active = tools.includes(t.id);
                return (
                  <TouchableOpacity
                    key={t.id}
                    onPress={() => setPartial({ tools: toggle(tools, t.id) })}
                    style={{
                      width: "22.5%", aspectRatio: 1, borderRadius: 16,
                      borderWidth: 2,
                      borderColor: active ? C.gold : "rgba(255,255,255,0.08)",
                      backgroundColor: active ? `${C.gold}15` : "rgba(255,255,255,0.04)",
                    }}
                    className="items-center justify-center gap-1"
                  >
                    <Text style={{ fontSize: 26 }}>{t.icon}</Text>
                    <Text style={{ fontSize: 10, color: active ? C.goldL : "rgba(255,255,255,0.4)" }}>{t.label}</Text>
                  </TouchableOpacity>
                );
              })}
            </View>
          </SetupShell>
        )}

        {/* ══════════ LOCATION ══════════ */}
        {phase === "location" && (
          <SetupShell eyebrow="STEP 5 OF 6" title="Your Location" subtitle="Required for accurate prayer times and Qibla direction." canNext={true} onNext={next} nextLabel="Set My Location">
            <TextInput
              autoFocus
              value={city}
              onChangeText={(text) => setPartial({ city: text })}
              placeholder="e.g. London, Dubai, Kuala Lumpur…"
              placeholderTextColor="rgba(232,204,128,0.3)"
              style={{ height: 56, borderRadius: 16, backgroundColor: "rgba(255,255,255,0.08)", borderColor: "rgba(201,168,76,0.2)", borderWidth: 1.5, paddingHorizontal: 20, fontSize: 15, color: "#fff" }}
            />
            <Text style={{ textAlign: "center", fontSize: 12, color: "rgba(255,255,255,0.3)", marginVertical: 14 }}>— or —</Text>
            <TouchableOpacity
              style={{ height: 52, borderRadius: 16, backgroundColor: `${C.gold}15`, borderColor: `${C.gold}50`, borderWidth: 1.5 }}
              className="flex-row items-center justify-center gap-2"
            >
              <MapPin size={18} color={C.goldL} />
              <Text style={{ fontSize: 14, fontWeight: "600", color: C.goldL }}>Use My Location Automatically</Text>
            </TouchableOpacity>
          </SetupShell>
        )}

        {/* ══════════ THEME ══════════ */}
        {phase === "theme" && (
          <SetupShell eyebrow="STEP 6 OF 6" title="Choose Your Theme" subtitle="You can change this anytime from settings." canNext={true} nextLabel="Apply Theme" onNext={next}>
            <ScrollView contentContainerStyle={{ flexDirection: "row", flexWrap: "wrap", gap: 12 }}>
              {THEMES.map((t) => {
                const active = theme === t.id;
                return (
                  <TouchableOpacity
                    key={t.id}
                    onPress={() => setPartial({ theme: t.id as ThemeId })}
                    style={{
                      width: "48%", borderRadius: 18, overflow: "hidden",
                      borderWidth: 2.5,
                      borderColor: active ? C.gold : "rgba(255,255,255,0.08)",
                    }}
                  >
                    <View style={{ height: 60, backgroundColor: t.preview[0] }} className="items-center justify-center flex-row gap-1.5">
                      {t.preview.map((c, i) => (
                        <View key={i} style={{ width: i === 2 ? 14 : 10, height: i === 2 ? 14 : 10, borderRadius: 999, backgroundColor: c, borderWidth: 1.5, borderColor: "rgba(255,255,255,0.3)" }} />
                      ))}
                    </View>
                    <View style={{ padding: 10, backgroundColor: "rgba(0,0,0,0.4)" }} className="flex-row justify-between items-center">
                      <Text style={{ fontSize: 12, fontWeight: "600", color: active ? C.goldL : "rgba(255,255,255,0.6)" }}>{t.label}</Text>
                      {active && <Check size={14} color={C.gold} />}
                    </View>
                  </TouchableOpacity>
                );
              })}
            </ScrollView>
          </SetupShell>
        )}

        {/* ══════════ DONE ══════════ */}
        {phase === "done" && (
          <View className="flex-1 items-center justify-center px-8" style={{ backgroundColor: C.dusk }}>
            {/* Crescent icon */}
            <View
              style={{ width: 120, height: 120, borderRadius: 60, backgroundColor: C.gold }}
              className="items-center justify-center mb-8"
            >
              <Text style={{ fontSize: 52 }}>☪️</Text>
            </View>

            <Text style={{ fontFamily: "Amiri", fontSize: 22, color: C.gold, marginBottom: 8 }}>
              بِسْمِ اللهِ
            </Text>
            <Text style={{ fontFamily: "Fraunces-Bold", fontSize: 34, color: "#fff", textAlign: "center", lineHeight: 40 }}>
              Welcome to{"\n"}Hayat{name ? `, ${name}` : ""}!
            </Text>
            <Text style={{ fontSize: 14, color: "rgba(255,255,255,0.5)", textAlign: "center", lineHeight: 22, marginTop: 14, maxWidth: 280 }}>
              Your Islamic companion is ready. May Allah make this a source of barakah in your life. 🤲
            </Text>

            {/* Summary chips */}
            <View className="flex-row flex-wrap gap-2 justify-center mt-7 mb-8">
              {goals.length > 0 && (
                <View style={{ backgroundColor: `${C.gold}18`, borderColor: `${C.gold}35`, borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5 }}>
                  <Text style={{ fontSize: 12, color: C.goldL }}>{goals.length} Goals set</Text>
                </View>
              )}
              {tools.length > 0 && (
                <View style={{ backgroundColor: `${C.gold}18`, borderColor: `${C.gold}35`, borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5 }}>
                  <Text style={{ fontSize: 12, color: C.goldL }}>{tools.length} Tools pinned</Text>
                </View>
              )}
              {city ? (
                <View style={{ backgroundColor: `${C.gold}18`, borderColor: `${C.gold}35`, borderWidth: 1, borderRadius: 999, paddingHorizontal: 12, paddingVertical: 5 }}>
                  <Text style={{ fontSize: 12, color: C.goldL }}>📍 {city}</Text>
                </View>
              ) : null}
            </View>

            <TouchableOpacity
              onPress={() => router.replace("/")}
              style={{ backgroundColor: C.gold, height: 56, borderRadius: 16, width: "100%" }}
              className="items-center justify-center"
            >
              <Text style={{ color: C.ink, fontWeight: "700", fontSize: 16 }}>Enter Hayat ✦</Text>
            </TouchableOpacity>
          </View>
        )}

      </View>
    </SafeAreaView>
  );
}

// ── SetupShell helper ─────────────────────────────────────────────
function SetupShell({
  eyebrow, title, subtitle, children, onNext, canNext, nextLabel = "Continue",
}: {
  eyebrow: string; title: string; subtitle?: string; children: React.ReactNode;
  onNext: () => void; canNext: boolean; nextLabel?: string;
}) {
  return (
    <View className="flex-1 px-6 pt-24 pb-8" style={{ backgroundColor: `${C.dusk}` }}>
      {/* Step label */}
      <View className="flex-row items-center gap-2 mb-2">
        <Text style={{ fontSize: 11, color: C.gold, letterSpacing: 2, textTransform: "uppercase" }} className="font-sans">
          {eyebrow}
        </Text>
      </View>

      <Text style={{ fontFamily: "Fraunces-Bold", fontSize: 28, color: "#fff", lineHeight: 34, marginBottom: 6 }}>
        {title}
      </Text>
      {subtitle && (
        <Text style={{ fontSize: 13, color: "rgba(255,255,255,0.45)", lineHeight: 20 }} className="font-sans">
          {subtitle}
        </Text>
      )}

      <View className="mt-8 flex-1">{children}</View>

      {/* Gold gradient CTA */}
      <TouchableOpacity
        disabled={!canNext}
        onPress={onNext}
        style={{
          backgroundColor: C.gold,
          height: 52, borderRadius: 16,
          opacity: canNext ? 1 : 0.3,
        }}
        className="w-full items-center justify-center flex-row gap-2"
      >
        <Text style={{ color: C.ink, fontWeight: "700", fontSize: 15 }} className="font-sans">
          {nextLabel}
        </Text>
        <ChevronRight size={16} color={C.ink} />
      </TouchableOpacity>
    </View>
  );
}
