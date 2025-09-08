export const Discounts = [
  { id: 1, name: "Descuento A", status: true, value: 10, date: "2023-10-05" },
  { id: 2, name: "Descuento B", status: false, value: 20, date: "2023-10-10" },
];

export const Sales = [
  { id: 1, productId: 1, price: 70, discountId: 2, clientId: 3, quantity: 3, total: 189, date: "2025-08-15" },
  { id: 2, productId: 2, price: 100, discountId: 1, clientId: 4, quantity: 1, total: 100, date: "2025-09-06" },
];

export const getDiscounts = () => {
  if (typeof window !== "undefined" && window.localStorage) {
    const data = localStorage.getItem("discounts");
    return data ? JSON.parse(data) : Discounts;
  }
  return Discounts;
};
export const setDiscounts = (discounts) => {
  if (typeof window !== "undefined" && window.localStorage) {
    localStorage.setItem("discounts", JSON.stringify(discounts));
  }
};

export const getSales = () => {
  if (typeof window !== "undefined" && window.localStorage) {
    const data = localStorage.getItem("sales");
    return data ? JSON.parse(data) : Sales;
  }
  return Sales;
};
export const setSales = (sales) => {
  if (typeof window !== "undefined" && window.localStorage) {
    localStorage.setItem("sales", JSON.stringify(sales));
  }
};