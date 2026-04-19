import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Image } from 'react-native';
import { Task } from '../types';
import { cn } from '../lib/utils';
import { FileText, Image as ImageIcon, CheckCircle, Calendar, Clock, Plus, Trash2, Download } from 'lucide-react-native';
import { ConfirmationModal } from '../components/ConfirmationModal';

interface TaskDetailsProps {
  task: Task;
  onComplete: () => void;
  onDelete: () => void;
}

export const TaskDetails: React.FC<TaskDetailsProps> = ({ task, onComplete, onDelete }) => {
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);

  return (
    <ScrollView className="flex-1 bg-surface" contentContainerClassName="px-6 pt-12 pb-40">
      <ConfirmationModal 
        isOpen={isDeleteModalOpen}
        title="Delete Task?"
        message="This action cannot be undone. All data associated with this task will be permanently removed."
        onConfirm={onDelete}
        onCancel={() => setIsDeleteModalOpen(false)}
      />

      <View className="bg-white rounded-3xl shadow-sm border border-outline-variant/30 overflow-hidden">
        {/* Header Section */}
        <View className="p-8 border-b border-outline-variant/20">
          <View className="flex-row flex-wrap items-center gap-3 mb-6">
            <View className={cn(
              "px-4 py-1 rounded-full",
              task.priority === 'high' ? "bg-tertiary/10" : "bg-secondary/10"
            )}>
              <Text className={cn(
                "text-[10px] font-bold uppercase tracking-widest",
                task.priority === 'high' ? "text-tertiary" : "text-secondary"
              )}>
                {task.priority === 'high' ? 'High Priority' : 'Standard'}
              </Text>
            </View>
            <View className="px-4 py-1 bg-surface-container rounded-full">
              <Text className="text-on-surface-variant text-[10px] font-bold uppercase tracking-widest">
                {task.course || 'General'}
              </Text>
            </View>
            <View className="px-4 py-1 bg-primary/10 rounded-full">
              <Text className="text-primary text-[10px] font-bold uppercase tracking-widest">
                Due {task.dueDate}
              </Text>
            </View>
          </View>
          
          <Text className="text-4xl font-black text-on-surface leading-tight tracking-tight mb-6">
            {task.title}
          </Text>
          
          <View className="flex-row items-center gap-6">
            <View className="flex-row items-center gap-2">
              <View className="w-8 h-8 rounded-full bg-surface-container items-center justify-center">
                <Calendar size={16} color="#475569" />
              </View>
              <View>
                <Text className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Created</Text>
                <Text className="text-sm font-bold text-on-surface">{task.createdAt}</Text>
              </View>
            </View>
            <View className="flex-row items-center gap-2">
              <View className="w-8 h-8 rounded-full bg-surface-container items-center justify-center">
                <Clock size={16} color="#475569" />
              </View>
              <View>
                <Text className="text-[10px] font-bold text-on-surface-variant uppercase tracking-widest">Last Edited</Text>
                <Text className="text-sm font-bold text-on-surface">{task.lastEdit}</Text>
              </View>
            </View>
          </View>
        </View>

        {/* Content Section */}
        <View className="p-8 space-y-12">
          <View>
            <Text className="text-sm font-bold text-on-surface-variant uppercase tracking-widest mb-4">Description</Text>
            <View className="space-y-4">
              <Text className="text-on-surface-variant text-lg leading-relaxed font-medium">
                {task.description}
              </Text>
              {task.id === '1' && (
                <View className="bg-surface-container-low p-6 rounded-2xl border border-outline-variant/10 mt-6">
                  <Text className="font-bold text-on-surface mb-3">Requirements:</Text>
                  <View className="space-y-3">
                    {['Minimum 2,500 word structural outline', 'Annotated bibliography with at least 12 peer-reviewed sources', 'Drafting of the "Methodology" section'].map((req, i) => (
                      <View key={i} className="flex-row items-start gap-3">
                        <View className="w-1.5 h-1.5 rounded-full bg-primary mt-2 flex-shrink-0" />
                        <Text className="text-sm flex-1">{req}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}
            </View>
          </View>

          {task.attachments && task.attachments.length > 0 && (
            <View>
              <Text className="text-sm font-bold text-on-surface-variant uppercase tracking-widest mb-6">Attachments</Text>
              <View className="flex-col gap-4">
                {task.attachments.map((file) => (
                  <View 
                    key={file.id}
                    className="flex-row items-center justify-between p-5 bg-surface-container-low rounded-2xl border border-outline-variant/10"
                  >
                    <View className="flex-row items-center gap-4 flex-1">
                      <View className="w-10 h-10 bg-white rounded-xl items-center justify-center shadow-sm">
                        {file.type === 'pdf' ? <FileText size={20} color="#2563eb" /> : <ImageIcon size={20} color="#0d9488" />}
                      </View>
                      <View className="flex-1">
                        <Text className="text-sm font-bold text-on-surface" numberOfLines={1}>{file.name}</Text>
                        <Text className="text-[10px] text-on-surface-variant font-bold uppercase tracking-widest">{file.size}</Text>
                      </View>
                    </View>
                    <Download size={16} color="#94a3b8" />
                  </View>
                ))}
              </View>
            </View>
          )}

          <View className="pt-8 border-t border-outline-variant/20">
            <View className="flex-row items-center justify-between mb-4">
              <Text className="text-sm font-bold text-on-surface-variant uppercase tracking-widest">Task Completion</Text>
              <Text className="text-primary font-black text-xl">{task.completion}%</Text>
            </View>
            <View className="h-4 w-full bg-surface-container rounded-full overflow-hidden p-1">
              <View style={{ width: `${task.completion}%` }} className="h-full bg-primary rounded-full shadow-lg" />
            </View>
          </View>
        </View>

        {/* Footer Actions */}
        <View className="bg-surface-container-low p-8 flex-col gap-4">
          <TouchableOpacity 
            onPress={onComplete}
            className="w-full bg-primary py-4 rounded-xl items-center flex-row justify-center gap-2 shadow-lg shadow-primary/10"
          >
            <CheckCircle size={20} color="#ffffff" />
            <Text className="text-on-primary font-bold">Mark as Complete</Text>
          </TouchableOpacity>
          <TouchableOpacity 
            onPress={() => setIsDeleteModalOpen(true)}
            className="w-full py-4 bg-white border border-tertiary/30 rounded-xl items-center flex-row justify-center gap-2"
          >
            <Trash2 size={20} color="#e11d48" />
            <Text className="text-tertiary font-bold">Delete Task</Text>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};
