import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  offers: [],
  loading: false,
  error: null,
  searchText: "",
};
const OffersListSlice = createSlice({
  name: "OffersList",
  initialState: initialState,
  reducers: {
    addOffer(state, action) {
      const exists = state.offers.some(
        (offer) =>
          offer.name === action.payload.name &&
          offer.client === action.payload.client,
      );

      if (!exists) {
        state.offers.push(action.payload);
      }
    },
    deleteOffer(state, action) {
      state.offers = state.offers.filter(
        (offer) => offer.id !== action.payload,
      );
    },
    setSearchText(state, action) {
      state.searchText = action.payload;
    },
  },
});

export default OffersListSlice.reducer;
export const { addOffer, deleteOffer, setSearchText } = OffersListSlice.actions;
