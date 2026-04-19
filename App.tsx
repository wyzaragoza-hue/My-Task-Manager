/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { View, SafeAreaView, StatusBar } from 'react-native';
import "../global.css";
import { Header } from './components/Header';
import { BottomNav } from './components/BottomNav';
import { Home } from './screens/Home';
import { CreateTask } from './screens/CreateTask';
import { TaskDetails } from './screens/TaskDetails';
import { Screen, Task } from './types';
import { MOCK_TASKS } from './constants';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('today');
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);

  const handleAddTask = (taskData: Partial<Task>) => {
    const newTask: Task = {
      id: Math.random().toString(36).substr(2, 9),
      title: taskData.title || 'Untitled Task',
      description: taskData.description || '',
      priority: taskData.priority || 'standard',
      dueDate: taskData.dueDate || 'Today',
      completion: 0,
      attachments: taskData.attachments || [],
      createdAt: taskData.createdAt || 'Just now',
      lastEdit: 'Just now',
    };
    setTasks([newTask, ...tasks]);
    setCurrentScreen('today');
  };

  const handleTaskClick = (task: Task) => {
    setSelectedTask(task);
    setCurrentScreen('task-details');
  };

  const handleBack = () => {
    if (currentScreen === 'task-details') {
      setCurrentScreen('today');
      setSelectedTask(null);
    } else if (currentScreen === 'add-task') {
      setCurrentScreen('today');
    }
  };

  const handleCompleteTask = () => {
    if (selectedTask) {
      setTasks(tasks.map(t => t.id === selectedTask.id ? { ...t, completion: 100 } : t));
      setCurrentScreen('today');
      setSelectedTask(null);
    }
  };

  const handleDeleteTask = (id: string) => {
    setTasks(tasks.filter(t => t.id !== id));
    setCurrentScreen('today');
    setSelectedTask(null);
  };

  return (
    <SafeAreaView className="flex-1 bg-surface">
      <StatusBar barStyle="dark-content" />
      <Header 
        currentScreen={currentScreen} 
        onBack={handleBack}
        onMenu={() => console.log('Menu clicked')}
        onDelete={() => selectedTask && handleDeleteTask(selectedTask.id)}
      />
      
      <View className="flex-1">
        {currentScreen === 'today' && (
          <Home 
            tasks={tasks} 
            onTaskClick={handleTaskClick} 
          />
        )}
        
        {currentScreen === 'add-task' && (
          <CreateTask 
            onAdd={handleAddTask} 
          />
        )}
        
        {currentScreen === 'task-details' && selectedTask && (
          <TaskDetails 
            task={selectedTask} 
            onComplete={handleCompleteTask}
            onDelete={() => handleDeleteTask(selectedTask.id)}
          />
        )}
      </View>

      <BottomNav 
        currentScreen={currentScreen} 
        onNavigate={(screen) => {
          setCurrentScreen(screen);
          if (screen !== 'task-details') setSelectedTask(null);
        }} 
      />
    </SafeAreaView>
  );
}

