import Discounts from "@/components/Sales/Discounts";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Descuentos | ERP Demo",
  description: "Esta es la página de descuentos para ERP Demo",
  // other metadata
};

const DiscountsPage = () => {
  return (
    <>
      <Discounts />
    </>
  );
};

export default DiscountsPage;
