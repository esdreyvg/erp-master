import Sales from "@/components/Sales/Sales";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Ventas | ERP Demo",
  description: "Esta es la página de ventas para ERP Demo",
  // other metadata
};

const SalesPage = () => {
  return (
    <>
      <Sales />
    </>
  );
};

export default SalesPage;
