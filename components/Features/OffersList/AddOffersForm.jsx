"use client";
import { useDispatch } from "react-redux";
import { addOffer } from "./OffersListSlice";
import { Form, InputNumber, Input, Select, Button } from "antd";

const AddOffersForm = ({ onSuccess, form }) => {
  const dispatch = useDispatch();

  function onFinish(values) {
    const offer = {
      id: Date.now(),
      name: values.offerName,
      sum: values.offerSum,
      client: values.clientName,
      status: values.offerStatus,
    };
    dispatch(addOffer(offer));
    onSuccess?.();
  }

  return (
    <div>
      <Form form={form} layout="vertical" onFinish={onFinish}>
        <Form.Item
          label="Название сделки"
          name="offerName"
          rules={[{ required: true, message: "Введите название" }]}
        >
          <Input />
        </Form.Item>

        <Form.Item
          label="Сумма"
          name="offerSum"
          rules={[{ required: true, message: "введите сумму" }]}
        >
          <InputNumber style={{ width: "100%" }} />
        </Form.Item>

        <Form.Item
          label="статус сделки"
          name="offerStatus"
          initialValue={"новая"}
        >
          <Select
            options={[
              { value: "новая", label: "новая" },
              { value: "в процессе", label: "в работе" },
              { value: "завершена", label: "завершена" },
            ]}
          />
        </Form.Item>

        <Form.Item
          label="Клиент"
          name="clientName"
          rules={[{ required: true, message: "Введите клиента" }]}
        >
          <Input />
        </Form.Item>
      </Form>
    </div>
  );
};

export default AddOffersForm;
