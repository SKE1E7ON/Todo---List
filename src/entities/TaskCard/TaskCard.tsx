import classNames from 'classnames';
import DeleteIcon from '../../app/assets/icons/delete.svg?react';
import EditIcon from '../../app/assets/icons/edit.svg?react';
import { CircularProgressBar } from '../../shared/CircularProgressBar/CircularProgressBar';
import { Task, Priority, Status } from '../../types';
import styles from './TaskCard.module.scss';

interface TaskCardProps {
  task: Task;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

// Функции для перевода на русский язык
const getPriorityText = (priority: Priority): string => {
  switch (priority) {
    case Priority.HIGH: return 'Высокий';
    case Priority.MEDIUM: return 'Средний';
    case Priority.LOW: return 'Низкий';
    default: return priority;
  }
};

const getStatusText = (status: Status): string => {
  switch (status) {
    case Status.TODO: return 'К выполнению';
    case Status.PROGRESS: return 'В процессе';
    case Status.DONE: return 'Выполнено';
    default: return status;
  }
};

export const TaskCard = ({ task, onEdit, onDelete }: TaskCardProps) => {
  const { id, title, priority, status, progress } = task;

  const priorityClass = {
    [Priority.HIGH]: styles.priorityHigh,
    [Priority.MEDIUM]: styles.priorityMedium,
    [Priority.LOW]: styles.priorityLow,
  }[priority];

  // Исправлено: добавлен todo статус или используем пустую строку для todo
  const statusClass = {
    [Status.TODO]: '', // Для статуса TODO не добавляем дополнительных стилей
    [Status.PROGRESS]: styles.statusProgress,
    [Status.DONE]: styles.statusDone,
  }[status];

  return (
    <div className={styles.taskCard}>
      <div className={classNames("flex", "w-100")}>
        <span className={styles.taskTitle}>Задача</span>
        <span className={styles.task}>{title}</span>
      </div>
      <div className="flex">
        <span className={styles.priorityTitle}>Приоритет</span>
        <span className={classNames(styles.priority, priorityClass)}>
          {getPriorityText(priority)}
        </span>
      </div>
      <div className={styles.taskStatusWrapper}>
        <button className={classNames(styles.status, statusClass)}>
          {getStatusText(status)}
        </button>
      </div>
      <div className={styles.progress}>
        <CircularProgressBar
          strokeWidth={2}
          sqSize={24}
          percentage={progress}
        />
      </div>
      <div className={styles.actions}>
        <EditIcon 
          className={classNames(styles.mr20, styles.cp)} 
          onClick={() => onEdit(task)} 
        />
        <DeleteIcon 
          className={styles.cp} 
          onClick={() => onDelete(id)} 
        />
      </div>
    </div>
  );
};