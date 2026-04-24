"use client";
import React, { useState } from "react";
import AddOffersForm from "../../Features/OffersList/AddOffersForm";
import { Button, Form } from "antd";
import AddOfferModal from "../Modals/AddOfferModal";

const AddOfferBtn = () => {
  const [open, setOpen] = useState(false);
  const [form] = Form.useForm();

  return (
    <div>
      <Button type="primary" onClick={() => setOpen(true)}>
        Добавить сделку
      </Button>
      <AddOfferModal
        open={open}
        onClose={() => setOpen(false)}
        title="добавить сделку"
        onSubmit={() => form.submit()}
      >
        <AddOffersForm
          form={form}
          onSuccess={() => {
            setOpen(false);
            form.resetFields();
          }}
        />
      </AddOfferModal>
    </div>
  );
};

export default AddOfferBtn;
