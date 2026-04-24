"use client";
import { Modal } from "antd";

const AddOfferModal = ({ open, onClose, children, title, onSubmit }) => {
  return (
    <>
      <Modal
        title={title}
        open={open}
        onCancel={onClose}
        centered
        onOk={onSubmit}
      >
        {children}
      </Modal>
    </>
  );
};

export default AddOfferModal;
