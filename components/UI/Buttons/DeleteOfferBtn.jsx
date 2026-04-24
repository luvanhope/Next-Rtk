import React, { useState } from "react";
import deleteOfferModal from "../Modals/DeleteOfferModal";
import { useDispatch } from "react-redux";

const DeleteOfferBtn = ({ recordId }) => {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <button
        className="border border-transparent bg-red-700 p-2 text-white! font-semibold rounded-xl active:bg-white "
        onClick={() => setOpen(true)}
      >
        удалить сделку
      </button>
      <deleteOfferModal
        open={open}
        onClose={() => setOpen(false)}
        title="удалить сделку"
      ></deleteOfferModal>
    </div>
  );
};

export default DeleteOfferBtn;
