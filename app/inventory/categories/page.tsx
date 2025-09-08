import Categories from "@/components/Inventory/Categories";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Categoria | ERP Demo",
  description: "Esta es la página de categoria para ERP Demo",
  // other metadata
};

const CategoriesPage = () => {
  return (
    <>
      <Categories />
    </>
  );
};

export default CategoriesPage;
