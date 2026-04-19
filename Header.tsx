import React, { useState } from 'react';
import { View, Text, TouchableOpacity, Image, SafeAreaView } from 'react-native';
import { Menu, ArrowLeft, MoreVertical, Trash2 } from 'lucide-react-native';
import { Screen } from '../types';
import { ConfirmationModal } from './ConfirmationModal';
import { cn } from '../lib/utils';

interface HeaderProps {
  currentScreen: Screen;
  onBack?: () => void;
  onMenu?: () => void;
  onDelete?: () => void;
}

export const Header: React.FC<HeaderProps> = ({ currentScreen, onBack, onMenu, onDelete }) => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const isHome = currentScreen === 'today';
  const isDetails = currentScreen === 'task-details';
  
  return (
    <SafeAreaView className="bg-white/70 border-b border-white/20">
      <View className="flex-row justify-between items-center px-6 py-4">
        <ConfirmationModal 
          isOpen={isDeleteModalOpen}
          title="Delete Task?"
          message="This action cannot be undone. All data associated with this task will be permanently removed."
          onConfirm={() => {
            onDelete?.();
            setIsDeleteModalOpen(false);
          }}
          onCancel={() => setIsDeleteModalOpen(false)}
        />

        <View className="flex-row items-center gap-4">
          {isHome ? (
            <TouchableOpacity 
              onPress={onMenu}
              className="p-2 rounded-full"
            >
              <Menu size={24} color="#2563eb" />
            </TouchableOpacity>
          ) : (
            <TouchableOpacity 
              onPress={onBack}
              className="p-2 rounded-full"
            >
              <ArrowLeft size={24} color="#2563eb" />
            </TouchableOpacity>
          )}
          <Text className="text-on-surface font-bold text-xl">
            {currentScreen === 'today' ? 'My Task Manager' : 
             currentScreen === 'add-task' ? 'My Task Manager' : 
             'Task Details'}
          </Text>
        </View>
        
        <View className="flex-row items-center gap-1">
          {isDetails && (
            <TouchableOpacity 
              onPress={() => setIsDeleteModalOpen(true)}
              className="p-2 rounded-full"
            >
              <Trash2 size={20} color="#e11d48" />
            </TouchableOpacity>
          )}
          
          {currentScreen === 'task-details' ? (
            <TouchableOpacity className="p-2 rounded-full">
              <MoreVertical size={24} color="#475569" />
            </TouchableOpacity>
          ) : (
            <View className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary-container">
              <Image 
                alt="User avatar" 
                className="w-full h-full" 
                source={{ uri: "https://picsum.photos/seed/student/100/100" }}
              />
            </View>
          )}
        </View>
      </View>
    </SafeAreaView>
  );
};
