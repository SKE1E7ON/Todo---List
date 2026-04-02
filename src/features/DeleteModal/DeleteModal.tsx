import { Button } from '../../shared/Button/Button';
import { Modal } from '../../shared/Modal/Modal';
import styles from './DeleteModal.module.scss';

interface DeleteModalProps {
  onClose: () => void;
  onConfirm: () => void;
}

export const DeleteModal = ({ onClose, onConfirm }: DeleteModalProps) => {
  return (
    <Modal onClose={onClose}>
      <div className={styles.deleteModal}>
        <p>Точно удалить задачу?</p>
        <div className={styles.actions}>
          <Button title="Удалить" onClick={onConfirm} />
          <Button title="Отмена" outline onClick={onClose} />
        </div>
      </div>
    </Modal>
  );
};