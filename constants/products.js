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
  if (typeof window !== "undefined" && window.localStorage) {
    const data = localStorage.getItem("products");
    return data ? JSON.parse(data) : Products;
  }
  return Products;
};
export const setProducts = (products) => {
  if (typeof window !== "undefined" && window.localStorage) {
    localStorage.setItem("products", JSON.stringify(products));
  }
};

export const getCategories = () => {
  if (typeof window !== "undefined" && window.localStorage) {
    const data = localStorage.getItem("categories");
    return data ? JSON.parse(data) : Categories;
  }
  return Categories;
};
export const setCategories = (categories) => {
  if (typeof window !== "undefined" && window.localStorage) {
    localStorage.setItem("categories", JSON.stringify(categories));
  }
};

export const getPurchases = () => {
  if (typeof window !== "undefined" && window.localStorage) {
    const data = localStorage.getItem("purchases");
    return data ? JSON.parse(data) : Purchases;
  }
  return Purchases;
};
export const setPurchases = (purchases) => {
  if (typeof window !== "undefined" && window.localStorage) {
    localStorage.setItem("purchases", JSON.stringify(purchases));
  }
};
