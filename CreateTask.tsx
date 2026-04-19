import React, { useState, useRef } from 'react';
import { View, Text, ScrollView, TextInput, TouchableOpacity, Image } from 'react-native';
import { Priority, Task, Attachment } from '../types';
import { cn } from '../lib/utils';
import { Check, Plus, Lightbulb, Upload, X, FileText, Image as ImageIcon } from 'lucide-react-native';

interface CreateTaskProps {
  onAdd: (task: Partial<Task>) => void;
}

export const CreateTask: React.FC<CreateTaskProps> = ({ onAdd }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState<Priority>('standard');
  const [attachments, setAttachments] = useState<Attachment[]>([]);

  const handleFileChange = () => {
    // In a real app, we'd use expo-document-picker
    alert('File picker would open here');
  };

  const removeAttachment = (id: string) => {
    setAttachments(attachments.filter(a => a.id !== id));
  };

  const handleSubmit = () => {
    if (!title) return;
    onAdd({
      title,
      description,
      priority,
      attachments,
      completion: 0,
      dueDate: 'Today',
      createdAt: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      lastEdit: 'Just now'
    });
  };

  return (
    <ScrollView className="flex-1 bg-surface" contentContainerClassName="px-6 pt-12 pb-40">
      <View className="mb-12">
        <Text className="text-5xl font-extrabold text-on-surface leading-tight tracking-tight mb-3">Create New Task</Text>
        <Text className="text-on-surface-variant text-lg font-medium max-w-md">Design your academic momentum, one step at a time.</Text>
      </View>

      <View className="space-y-8">
        <View className="bg-white rounded-2xl p-8 shadow-sm border border-outline-variant/30 space-y-8">
          <View className="space-y-3">
            <Text className="text-on-surface-variant text-xs font-bold tracking-widest uppercase">Task Title</Text>
            <TextInput 
              value={title}
              onChangeText={setTitle}
              className="w-full bg-surface-container-low border border-outline-variant/20 rounded-xl px-5 py-4 text-on-surface text-xl font-bold outline-none" 
              placeholder="What needs to be done?" 
            />
          </View>

          <View className="space-y-3">
            <Text className="text-on-surface-variant text-xs font-bold tracking-widest uppercase">Description</Text>
            <TextInput 
              multiline
              numberOfLines={6}
              value={description}
              onChangeText={setDescription}
              className="w-full bg-surface-container-low border border-outline-variant/20 rounded-xl px-5 py-4 text-on-surface text-start outline-none leading-relaxed min-h-[150px]" 
              placeholder="Break down the complexity..." 
            />
          </View>

          <View className="space-y-4">
            <Text className="text-on-surface-variant text-xs font-bold tracking-widest uppercase">Attachments</Text>
            
            <View className="flex-col gap-4">
              {attachments.map((file) => (
                <View 
                  key={file.id}
                  className="flex-row items-center justify-between p-4 bg-surface-container-low rounded-xl border border-outline-variant/10"
                >
                  <View className="flex-row items-center gap-3 flex-1">
                    {file.type === 'pdf' ? <FileText size={20} color="#2563eb" /> : <ImageIcon size={20} color="#0d9488" />}
                    <View className="flex-1">
                      <Text className="text-sm font-bold" numberOfLines={1}>{file.name}</Text>
                      <Text className="text-[10px] text-on-surface-variant font-bold uppercase tracking-wider">{file.size}</Text>
                    </View>
                  </View>
                  <TouchableOpacity 
                    onPress={() => removeAttachment(file.id)}
                    className="p-1.5"
                  >
                    <X size={16} color="#e11d48" />
                  </TouchableOpacity>
                </View>
              ))}

              <TouchableOpacity 
                onPress={handleFileChange}
                className="flex-col items-center justify-center gap-2 p-8 border-2 border-dashed border-outline-variant/30 rounded-xl bg-surface-container-low"
              >
                <View className="w-10 h-10 bg-surface-container rounded-full items-center justify-center">
                  <Upload size={20} color="#475569" />
                </View>
                <Text className="text-xs font-bold text-on-surface-variant">Upload Files</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View className="bg-white rounded-2xl p-8 shadow-sm border border-outline-variant/30 space-y-6">
          <Text className="text-on-surface-variant text-xs font-bold tracking-widest uppercase">Priority Level</Text>
          <View className="flex-col gap-3">
            <TouchableOpacity 
              onPress={() => setPriority('high')}
              className={cn(
                "flex-row items-center justify-between px-5 py-4 rounded-xl border-2",
                priority === 'high' ? "border-tertiary bg-tertiary/[0.02]" : "border-transparent bg-surface-container-low"
              )}
            >
              <View className="flex-row items-center gap-3">
                <View className={cn("w-2.5 h-2.5 rounded-full", priority === 'high' ? "bg-tertiary" : "bg-outline")} />
                <Text className={cn("font-bold text-sm", priority === 'high' ? "text-tertiary" : "text-on-surface")}>High Priority</Text>
              </View>
              {priority === 'high' && <Check size={20} color="#e11d48" />}
            </TouchableOpacity>

            <TouchableOpacity 
              onPress={() => setPriority('standard')}
              className={cn(
                "flex-row items-center justify-between px-5 py-4 rounded-xl border-2",
                priority === 'standard' ? "border-secondary bg-secondary/[0.02]" : "border-transparent bg-surface-container-low"
              )}
            >
              <View className="flex-row items-center gap-3">
                <View className={cn("w-2.5 h-2.5 rounded-full", priority === 'standard' ? "bg-secondary" : "bg-outline")} />
                <Text className={cn("font-bold text-sm", priority === 'standard' ? "text-secondary" : "text-on-surface")}>Standard</Text>
              </View>
              {priority === 'standard' && <Check size={20} color="#0d9488" />}
            </TouchableOpacity>
          </View>
        </View>

        <View className="bg-primary p-8 rounded-2xl shadow-lg relative overflow-hidden">
          <View className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16" />
          <View className="relative z-10">
            <View className="flex-row items-center gap-2 mb-4">
              <Lightbulb size={20} color="#ffffff" />
              <Text className="text-on-primary text-xs font-bold tracking-widest uppercase">Pro Tip</Text>
            </View>
            <Text className="text-on-primary text-lg font-bold leading-tight mb-4">
              Divide large goals into micro-tasks to stay focused.
            </Text>
            <Text className="text-on-primary/70 text-sm leading-relaxed">
              Smaller tasks are easier to manage and provide a sense of accomplishment more frequently.
            </Text>
          </View>
        </View>

        <TouchableOpacity 
          onPress={handleSubmit}
          disabled={!title}
          className={cn(
            "bg-primary py-5 rounded-xl items-center shadow-lg shadow-primary/20 flex-row justify-center gap-3",
            !title && "opacity-50"
          )}
        >
          <Plus size={24} color="#ffffff" />
          <Text className="text-on-primary font-bold text-lg">Create Task</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};
