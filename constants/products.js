export const Products = [
  { id: 1, name: "Producto A", stock: 10, category: 1 },
  { id: 2, name: "Producto B", stock: 5, category: 2 },
];

export const Categories = [
  { id: 1, name: "Categoría 1" },
  { id: 2, name: "Categoría 2" },
];

export const Purchases = [
  { id: 1, productId: 1, quantity: 3, date: "2023-10-01" },
  { id: 2, productId: 2, quantity: 2, date: "2023-10-02" },
];

export const getProducts = () => {
  const data = localStorage.getItem("products");
  return data ? JSON.parse(data) : Products;
};
export const setProducts = (products) => {
  localStorage.setItem("products", JSON.stringify(products));
};

export const getCategories = () => {
  const data = localStorage.getItem("categories");
  return data ? JSON.parse(data) : Categories;
};
export const setCategories = (categories) => {
  localStorage.setItem("categories", JSON.stringify(categories));
};

export const getPurchases = () => {
  const data = localStorage.getItem("purchases");
  return data ? JSON.parse(data) : Purchases;
};
export const setPurchases = (purchases) => {
  localStorage.setItem("purchases", JSON.stringify(purchases));
};
