import React from 'react';
import { View, Text, TouchableOpacity, Modal } from 'react-native';
import { AlertTriangle, X } from 'lucide-react-native';

interface ConfirmationModalProps {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  isOpen,
  title,
  message,
  onConfirm,
  onCancel,
}) => {
  return (
    <Modal
      transparent
      visible={isOpen}
      animationType="fade"
      onRequestClose={onCancel}
    >
      <View className="flex-1 justify-center items-center bg-black/50 px-6">
        <View className="bg-white w-full rounded-3xl p-8 items-center shadow-xl relative">
          <TouchableOpacity 
            onPress={onCancel}
            className="absolute top-4 right-4 p-2 rounded-full"
          >
            <X size={20} color="#475569" />
          </TouchableOpacity>

          <View className="w-16 h-16 bg-tertiary/10 rounded-full items-center justify-center mb-6">
            <AlertTriangle size={32} color="#e11d48" />
          </View>
          
          <Text className="text-on-surface text-2xl font-bold mb-3 text-center">{title}</Text>
          <Text className="text-on-surface-variant text-center leading-relaxed mb-8">
            {message}
          </Text>
          
          <View className="w-full gap-3">
            <TouchableOpacity 
              onPress={onConfirm}
              className="w-full bg-tertiary py-4 rounded-xl items-center"
            >
              <Text className="text-on-primary font-bold">Delete Task</Text>
            </TouchableOpacity>
            
            <TouchableOpacity 
              onPress={onCancel}
              className="w-full bg-surface-container py-4 rounded-xl items-center"
            >
              <Text className="text-on-surface font-bold">Cancel</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};
