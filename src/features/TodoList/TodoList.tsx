import styles from './TodoList.module.scss';
import Add from '../../app/assets/icons/add.svg?react';
import { AddEditTaskModal } from '../../features/AddEditTaskModal/AddEditTaskModal';
import { Button } from '../../shared/Button/Button';
import { DeleteModal } from '../../features/DeleteModal/DeleteModal';
import { TaskCard } from '../../entities/TaskCard/TaskCard';
import { taskList as initialTaskList } from '../../shared/serverData/taskList';
import { useState } from 'react';
import { Task, TaskFormData, Status } from '../../types'; // Убрали Priority

export const TodoList = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTaskList);
  const [showAddEditModal, setShowAddEditModal] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [taskToDelete, setTaskToDelete] = useState<string | null>(null);

  const handleAddTask = (taskData: TaskFormData) => {
    const newTask: Task = {
      id: Date.now().toString(),
      ...taskData,
      progress: taskData.status === Status.DONE ? 100 : 
                taskData.status === Status.PROGRESS ? 50 : 0
    };
    // Добавляем задачу в начало списка
    setTasks(prev => [newTask, ...prev]);
    setShowAddEditModal(false);
  };

  const handleEditTask = (taskData: TaskFormData) => {
    if (!editingTask) return;
    
    const updatedTask: Task = {
      ...editingTask,
      ...taskData,
      progress: taskData.status === Status.DONE ? 100 : 
                taskData.status === Status.PROGRESS ? 50 : 0
    };
    
    setTasks(prev => prev.map(task => 
      task.id === editingTask.id ? updatedTask : task
    ));
    setShowAddEditModal(false);
    setEditingTask(null);
  };

  const handleDeleteTask = () => {
    if (!taskToDelete) return;
    
    setTasks(prev => prev.filter(task => task.id !== taskToDelete));
    setShowDeleteModal(false);
    setTaskToDelete(null);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setShowAddEditModal(true);
  };

  const openDeleteModal = (taskId: string) => {
    setTaskToDelete(taskId);
    setShowDeleteModal(true);
  };

  return (
    <>
      <div className={styles.pageWrapper}>
        <div className={styles.topTitle}>
          <h2>Список задач</h2>
          <Button 
            title="Добавить задачу" 
            icon={<Add />} 
            onClick={() => {
              setEditingTask(null);
              setShowAddEditModal(true);
            }}
          />
        </div>
        <div className={styles.taskContainer}>
          {tasks.map((task) => (
            <TaskCard 
              key={task.id} 
              task={task}
              onEdit={() => openEditModal(task)}
              onDelete={() => openDeleteModal(task.id)}
            />
          ))}
        </div>
      </div>
      
      {showAddEditModal && (
        <AddEditTaskModal 
          task={editingTask}
          onClose={() => {
            setShowAddEditModal(false);
            setEditingTask(null);
          }}
          onSave={editingTask ? handleEditTask : handleAddTask}
        />
      )}
      
      {showDeleteModal && (
        <DeleteModal 
          onClose={() => {
            setShowDeleteModal(false);
            setTaskToDelete(null);
          }}
          onConfirm={handleDeleteTask}
        />
      )}
    </>
  );
};