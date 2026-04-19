import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';
import { Calendar, PlusCircle, BarChart2 } from 'lucide-react-native';
import { Screen } from '../types';
import { cn } from '../lib/utils';

interface BottomNavProps {
  currentScreen: Screen;
  onNavigate: (screen: Screen) => void;
}

export const BottomNav: React.FC<BottomNavProps> = ({ currentScreen, onNavigate }) => {
  return (
    <View className="absolute bottom-0 left-0 w-full bg-white/90 border-t border-outline-variant/20 flex-row justify-around items-center px-4 pb-10 pt-3">
      <TouchableOpacity 
        onPress={() => onNavigate('today')}
        className={cn(
          "flex-col items-center gap-1 px-5 py-2 rounded-2xl",
          currentScreen === 'today' ? "bg-surface-container-high" : ""
        )}
      >
        <Calendar size={24} color={currentScreen === 'today' ? "#2563eb" : "#475569"} />
        <Text className={cn(
          "text-[12px] font-medium",
          currentScreen === 'today' ? "text-primary font-semibold" : "text-on-surface-variant"
        )}>Today</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        onPress={() => onNavigate('add-task')}
        className={cn(
          "flex-col items-center gap-1 px-5 py-2 rounded-2xl",
          currentScreen === 'add-task' ? "bg-surface-container-high" : ""
        )}
      >
        <PlusCircle size={24} color={currentScreen === 'add-task' ? "#2563eb" : "#475569"} />
        <Text className={cn(
          "text-[12px] font-medium",
          currentScreen === 'add-task' ? "text-primary font-semibold" : "text-on-surface-variant"
        )}>Add Task</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        className="flex-col items-center gap-1 px-5 py-2"
      >
        <BarChart2 size={24} color="#475569" />
        <Text className="text-[12px] font-medium text-on-surface-variant">Insights</Text>
      </TouchableOpacity>
    </View>
  );
};
