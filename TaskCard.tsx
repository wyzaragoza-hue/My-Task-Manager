import React from 'react';
import { View, Text, TouchableOpacity, Image } from 'react-native';
import { Task } from '../types';
import { cn } from '../lib/utils';
import { Beaker, History, Users, ArrowRight } from 'lucide-react-native';
import * as motion from 'react-native-reanimated';

interface TaskCardProps {
  task: Task;
  onClick: () => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onClick }) => {
  const isHigh = task.priority === 'high';
  
  const getIcon = () => {
    switch (task.course) {
      case 'Biology Lab':
      case 'Academic': return <Beaker size={20} color="#0d9488" />;
      case 'History 101': return <History size={20} color="#0d9488" />;
      case 'Social Comm': return <Users size={20} color="#475569" />;
      case 'Personal': return <Users size={20} color="#0d9488" />;
      case 'Career': return <Beaker size={20} color="#2563eb" />;
      case 'Finance': return <History size={20} color="#94a3b8" />;
      default: return null;
    }
  };

  return (
    <TouchableOpacity 
      onPress={onClick}
      activeOpacity={0.7}
      className={cn(
        "bg-white rounded-xl p-6 border border-outline-variant/30 mb-4 shadow-sm",
        isHigh && "border-tertiary/20 bg-tertiary/[0.02]"
      )}
    >
      <View className="flex-row justify-between items-start mb-4">
        <View className="flex-row items-center gap-2">
          <View className={cn(
            "w-2 h-2 rounded-full",
            isHigh ? "bg-tertiary" : "bg-secondary"
          )} />
          <Text className={cn(
            "text-[10px] font-bold uppercase tracking-widest",
            isHigh ? "text-tertiary" : "text-secondary"
          )}>
            {isHigh ? 'High Priority' : 'Standard'}
          </Text>
        </View>
        <Text className="text-on-surface-variant text-[11px] font-semibold bg-surface-container px-2 py-0.5 rounded-md">
          {task.dueDate}
        </Text>
      </View>

      <View className="flex-grow">
        <View className="flex-row items-center gap-2 mb-2">
          {getIcon()}
          <Text className="text-xs font-bold text-on-surface-variant uppercase tracking-wide">
            {task.course || 'General'}
          </Text>
        </View>
        <Text className="font-bold text-lg mb-2 text-on-surface leading-snug">
          {task.title}
        </Text>
        <Text className="text-on-surface-variant text-sm leading-relaxed mb-6" numberOfLines={2}>
          {task.description}
        </Text>
      </View>

      <View className="flex-row items-center justify-between pt-4 border-t border-outline-variant/20">
        <View className="flex-row -space-x-1.5">
          <Image 
            className="w-6 h-6 rounded-full border-2 border-white" 
            source={{ uri: `https://picsum.photos/seed/${task.id}a/40/40` }} 
          />
          <Image 
            className="w-6 h-6 rounded-full border-2 border-white" 
            source={{ uri: `https://picsum.photos/seed/${task.id}b/40/40` }} 
          />
        </View>
        <View className="flex-row items-center gap-1">
          <Text className="text-primary font-bold text-xs">View Details</Text>
          <ArrowRight size={12} color="#2563eb" />
        </View>
      </View>
    </TouchableOpacity>
  );
};
