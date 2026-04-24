import { configureStore } from "@reduxjs/toolkit";
import OffersListSlice from "../components/Features/OffersList/OffersListSlice"

export const store = configureStore({
    reducer: {
       OffersList: OffersListSlice,
    }
})

