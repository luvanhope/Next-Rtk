"use client";
import OffersList from "@/components/Features/OffersList/OffersList";
import Header from "@/components/Shared/Header/Header";
import AddOfferBtn from "../components/UI/Buttons/AddOfferBtn";

export default function Home() {
  return (
    <div className="page">
      <Header />
      <OffersList />

      <div className="flex justify-center pt-4">
        <AddOfferBtn />
      </div>
    </div>
  );
}
