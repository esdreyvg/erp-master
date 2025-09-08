import Purchases from "@/components/Inventory/Purchases";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Compras | ERP Demo",
  description: "Esta es la página de compras para ERP Demo",
  // other metadata
};

const PurchasesPage = () => {
  return (
    <>
      <Purchases />
    </>
  );
};

export default PurchasesPage;
