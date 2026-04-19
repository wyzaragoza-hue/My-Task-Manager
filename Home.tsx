import React from 'react';
import { View, Text, ScrollView, TouchableOpacity } from 'react-native';
import { Task } from '../types';
import { TaskCard } from '../components/TaskCard';
import { FocusSessionCard } from '../components/FocusSessionCard';
import * as motion from 'react-native-reanimated';

interface HomeProps {
  tasks: Task[];
  onTaskClick: (task: Task) => void;
}

export const Home: React.FC<HomeProps> = ({ tasks, onTaskClick }) => {
  const highPriorityTasks = tasks.filter(t => t.priority === 'high');
  const standardTasks = tasks.filter(t => t.priority === 'standard');

  return (
    <ScrollView className="flex-1 bg-surface" contentContainerClassName="px-6 pt-12 pb-40">
      <View className="mb-12 flex-col md:flex-row md:items-end justify-between gap-6">
        <View>
          <Text className="text-5xl font-extrabold text-on-surface tracking-tight mb-3">My Tasks</Text>
          <Text className="text-on-surface-variant text-lg font-medium max-w-md leading-relaxed">
            Manage your academic and personal goals with precision and focus.
          </Text>
        </View>
        
        <View className="flex-row items-center gap-4 bg-white p-2 rounded-2xl shadow-sm border border-outline-variant/30">
          <View className="px-4 py-2 text-center border-r border-outline-variant/30">
            <Text className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">Total</Text>
            <Text className="text-xl font-black text-on-surface">{tasks.length}</Text>
          </View>
          <View className="px-4 py-2 text-center">
            <Text className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest mb-1">High</Text>
            <Text className="text-xl font-black text-tertiary">{highPriorityTasks.length}</Text>
          </View>
        </View>
      </View>

      <View className="space-y-8">
        <View className="flex-row items-center justify-between mb-2">
          <Text className="text-sm font-bold text-on-surface-variant uppercase tracking-widest flex-row items-center gap-2">
            Priority Tasks
          </Text>
        </View>
        
        <View className="flex-col gap-4">
          {highPriorityTasks.map(task => (
            <TaskCard key={task.id} task={task} onClick={() => onTaskClick(task)} />
          ))}
        </View>

        <View className="flex-row items-center justify-between mb-2 pt-4">
          <Text className="text-sm font-bold text-on-surface-variant uppercase tracking-widest flex-row items-center gap-2">
            Standard Tasks
          </Text>
        </View>

        <View className="flex-col gap-4">
          {standardTasks.map(task => (
            <TaskCard key={task.id} task={task} onClick={() => onTaskClick(task)} />
          ))}
        </View>
      </View>

      <View className="mt-8 mb-32">
        <View className="bg-white p-8 rounded-2xl shadow-sm border border-outline-variant/30 relative overflow-hidden">
          <Text className="font-bold text-xl mb-6 text-on-surface">Weekly Progress</Text>
          
          <View className="space-y-6">
            <View className="flex-row justify-between items-end mb-2">
              <View>
                <Text className="text-3xl font-black text-primary">82%</Text>
                <Text className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Tasks Completed</Text>
              </View>
              <View className="items-end">
                <Text className="text-sm font-bold text-secondary">+12%</Text>
                <Text className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">vs Last Week</Text>
              </View>
            </View>
            
            <View className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
              <View style={{ width: '82%' }} className="h-full bg-primary rounded-full" />
            </View>

            <Text className="text-xs text-on-surface-variant leading-relaxed font-medium">
              You're performing exceptionally well this week. Keep up the momentum to reach your goals.
            </Text>
          </View>
        </View>

        <View className="mt-8">
          <FocusSessionCard />
        </View>
      </View>
    </ScrollView>
  );
};
