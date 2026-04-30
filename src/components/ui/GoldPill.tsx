import React from "react";
import { View, Text } from "react-native";

interface Props {
  children: string;
  className?: string;
}

export function GoldPill({ children, className = "" }: Props) {
  return (
    <View 
      className={`bg-primary/20 border border-primary/40 px-3 py-1 rounded-full self-start ${className}`}
    >
      <Text className="text-[10px] text-primary tracking-[0.12em] font-bold uppercase">
        {children}
      </Text>
    </View>
  );
}
