"use client";
import { Modal } from "antd";

const DeleteOfferModal = ({ open, onClose, onConfirm, title, loading }) => {
  return (
    <Modal
      title={title}
      open={open}
      onCancel={onClose}
      centered
      okText="Удалить"
      cancelText="Отмена"
      onOk={onConfirm}
      okButtonProps={{ danger: true }}
    >
      <p>Ты точно хочешь удалить эту сделку? Это действие нельзя отменить.</p>
    </Modal>
  );
};

export default DeleteOfferModal;
