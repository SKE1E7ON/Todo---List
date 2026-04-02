import classNames from 'classnames';
import { useState, useEffect, FormEvent } from 'react';
import Close from '../../app/assets/icons/close.svg?react';
import { Button } from '../../shared/Button/Button';
import { Input } from '../../shared/Input/Input';
import { Modal } from '../../shared/Modal/Modal';
import { Task, TaskFormData, Priority, Status } from '../../types';
import styles from './AddEditTaskModal.module.scss';

interface AddEditTaskModalProps {
  task?: Task | null;
  onClose: () => void;
  onSave: (taskData: TaskFormData) => void;
}

// Функция для перевода приоритета на русский
const getPriorityText = (priority: Priority): string => {
  switch (priority) {
    case Priority.HIGH: return 'Высокий';
    case Priority.MEDIUM: return 'Средний';
    case Priority.LOW: return 'Низкий';
    default: return priority;
  }
};

export const AddEditTaskModal = ({ task, onClose, onSave }: AddEditTaskModalProps) => {
  const [formData, setFormData] = useState<TaskFormData>({
    title: '',
    priority: Priority.MEDIUM,
    status: Status.TODO
  });

  useEffect(() => {
    if (task) {
      setFormData({
        title: task.title,
        priority: task.priority,
        status: task.status
      });
    } else {
      setFormData({
        title: '',
        priority: Priority.MEDIUM,
        status: Status.TODO
      });
    }
  }, [task]);

  const handleInputChange = (name: keyof TaskFormData, value: string) => {
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handlePriorityChange = (priority: Priority) => {
    setFormData(prev => ({
      ...prev,
      priority
    }));
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (formData.title.trim()) {
      onSave(formData);
      // Модальное окно закроется в обработчике onSave в TodoList
    }
  };

  return (
    <Modal onClose={onClose}>
      <form onSubmit={handleSubmit}>
        <div className={styles.addEditModal}>
          <div className={styles.flxBetween}>
            <span className={styles.modalTitle}>
              {task ? 'Редактировать задачу' : 'Добавить задачу'}
            </span>
            <Close className={styles.cp} onClick={onClose} />
          </div>
          <Input
            label="Задача"
            placeholder="Введите текст.."
            onChange={(value) => handleInputChange('title', value)}
            name="title"
            value={formData.title}
            required={true}
          />
          <div className={styles.modalPriority}>
            <span>Приоритет</span>
            <ul className={styles.priorityButtons}>
              {Object.values(Priority).map((priority) => (
                <li
                  key={priority}
                  className={classNames(
                    styles.priorityButton,
                    styles[priority],
                    { [styles.selected]: formData.priority === priority }
                  )}
                  onClick={() => handlePriorityChange(priority)}
                >
                  {getPriorityText(priority)}
                </li>
              ))}
            </ul>
          </div>
          <div className={classNames(styles.flxRight, styles.mt50)}>
            <Button 
              title={task ? 'Сохранить' : 'Добавить'}
              type="submit"
            />
          </div>
        </div>
      </form>
    </Modal>
  );
};