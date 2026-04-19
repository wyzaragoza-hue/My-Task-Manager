import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Timer } from 'lucide-react-native';

export const FocusSessionCard: React.FC = () => {
  return (
    <View className="bg-inverse-surface p-8 rounded-2xl items-center text-center gap-6 relative overflow-hidden shadow-lg">
      <View className="absolute top-0 right-0 w-32 h-32 bg-primary/10 rounded-full -mr-16 -mt-16" />
      <View className="absolute bottom-0 left-0 w-32 h-32 bg-secondary/10 rounded-full -ml-16 -mb-16" />
      
      <View className="w-20 h-20 bg-primary/10 rounded-2xl items-center justify-center shadow-inner">
        <Timer size={40} color="#dbeafe" />
      </View>
      
      <View className="relative z-10">
        <Text className="text-on-primary text-2xl font-bold mb-2 text-center">Deep Focus</Text>
        <Text className="text-inverse-on-surface text-sm leading-relaxed opacity-80 text-center">
          Ready to dive in? Start a 45-minute Pomodoro session with curated lo-fi study beats.
        </Text>
      </View>
      
      <TouchableOpacity className="relative z-10 w-full bg-primary py-4 rounded-xl items-center shadow-lg shadow-primary/20">
        <Text className="text-on-primary font-bold text-sm">Start Focus Session</Text>
      </TouchableOpacity>
    </View>
  );
};
