"use client";
import { useDispatch, useSelector } from "react-redux";
import { deleteOffer, searchOffer, setSearchText } from "./OffersListSlice";
import { Table, Tag } from "antd";
import { useState } from "react";
import { Input } from "@/components/UI/input";
import DeleteOfferModal from "../../UI/Modals/DeleteOfferModal";

const OffersList = () => {
  const [open, setOpen] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const offers = useSelector((state) => state.OffersList.offers);

  const searchText = useSelector((state) => state.OffersList.searchText);

  const filteredOffers = offers.filter(
    (item) =>
      item.name.toLowerCase().includes(searchText.toLowerCase()) ||
      item.client.toLowerCase().includes(searchText.toLowerCase()) ||
      item.status.toLowerCase().includes(searchText.toLowerCase()) ||
      String(item.sum).toLowerCase().includes(searchText.toLowerCase()),
  );

  const columns = [
    {
      title: "Название сделки",
      dataIndex: "name",
      key: "name",
    },
    {
      title: "Сумма",
      dataIndex: "sum",
      key: "sum",
    },
    {
      title: "Клиент",
      dataIndex: "client",
      key: "client",
    },
    {
      title: "статус",
      dataIndex: "status",
      key: "status",
      render: (status) => {
        const custom = {
          новая: "blue",
          "в работе": "orange",
          завершена: "green",
        };

        return <Tag color={custom[status]}>{status}</Tag>;
      },
    },

    {
      title: "Действие",
      key: "action",
      render: (_, record) => (
        <button
          className="bg-red-700 p-2 text-white! font-semibold rounded-xl"
          onClick={() => {
            setSelectedId(record.id);
            setOpen(true);
          }}
        >
          удалить сделку
        </button>
      ),
    },
  ];
  const dispatch = useDispatch();

  return (
    <>
      <div className="flex justify-center py-[30px]">
        <Input
          onChange={(e) => dispatch(setSearchText(e.target.value))}
          placeholder="поиск"
        />
      </div>
      <Table
        columns={columns}
        dataSource={filteredOffers}
        rowKey="id"
        pagination={{
          position: ["bottomCenter"],
        }}
      />
      <DeleteOfferModal
        open={open}
        onClose={() => setOpen(false)}
        title="Удаление сделки"
        onConfirm={() => {
          dispatch(deleteOffer(selectedId));
          setOpen(false);
          setSelectedId(null);
        }}
      />
    </>
  );
};

export default OffersList;
