import Inventory from "@/components/Inventory/Inventory";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Inventario | ERP Demo",
  description: "Esta es la página de inventario para ERP Demo",
  // other metadata
};

const InventoryPage = () => {
  return (
    <>
      <Inventory />
    </>
  );
};

export default InventoryPage;
