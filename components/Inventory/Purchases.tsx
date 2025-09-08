"use client";
import React, { useState } from "react";

import {
  Table,
  TableHead,
  TableHeaderCell,
  TableBody,
  TableRow,
  TableCell,
  Title,
} from "@tremor/react";
import { getPurchases, setPurchases, getProducts } from "@/constants/products";

interface Purchase {
  id: number;
  productId: number;
  quantity: number;
  date: string;
}
interface Product {
  id: number;
  name: string;
  stock: number;
  category: number;
}

export default function Purchases() {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [purchases, setPurchasesState] = useState<Purchase[]>(getPurchases());
  const [form, setForm] = useState({ productId: 0, quantity: 0, date: "" });

  const Products: Product[] = getProducts();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let updatedPurchases: Purchase[];
    if (isEditing && editId !== null) {
      // Editar compra existente
      updatedPurchases = purchases.map((c: Purchase) =>
        c.id === editId
          ? {
              ...c,
              productId: Number(form.productId),
              quantity: Number(form.quantity),
              date: form.date,
            }
          : c
      );
      setIsEditing(false);
      setEditId(null);
      setForm({ productId: 0, quantity: 0, date: "" });
    } else {
      // Agregar nueva compra
      if (!form.productId || !form.quantity || !form.date) return;
      updatedPurchases = [
        ...purchases,
        {
          id: purchases.length + 1,
          productId: Number(form.productId),
          quantity: Number(form.quantity),
          date: form.date,
        },
      ];
      setForm({ productId: 0, quantity: 0, date: "" });
    }
    setPurchasesState(updatedPurchases);
    setPurchases(updatedPurchases);
  };

  const handleEditClick = (id: number) => {
    const purchase = purchases.find((c: Purchase) => c.id === id);
    if (purchase) {
      setForm({
        productId: purchase.productId,
        quantity: purchase.quantity,
        date: purchase.date,
      });
      setIsEditing(true);
      setEditId(id);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <Title className="mb-4.5 text-2xl font-bold">Compras</Title>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <div className="flex flex-row gap-2 mb-4">
          <select
            className="rounded border-[1.5px] border-stroke bg-transparent py-3 px-1 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary dark:disabled:bg-black"
            name="productId"
            value={form.productId}
            onChange={handleChange}
            required
          >
            <option value="">Seleccionar producto</option>
            {Products.map((product: Product) => (
              <option key={product.id} value={product.id}>
                {product.name}
              </option>
            ))}
          </select>
          <input
            className="rounded border-[1.5px] border-stroke bg-transparent py-3 px-1 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary dark:disabled:bg-black"
            type="number"
            name="quantity"
            placeholder="Cantidad a comprar"
            value={form.quantity}
            onChange={handleChange}
            required
          />
          <input
            className="rounded border-[1.5px] border-stroke bg-transparent py-3 px-1 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary dark:disabled:bg-black"
            type="date"
            name="date"
            placeholder="Fecha de Compra"
            value={form.date}
            onChange={handleChange}
            required
          />
          <button className="justify-center rounded bg-primary p-3 font-medium text-gray" type="submit">
            {isEditing ? "Guardar" : "Agregar"}
          </button>
        </div>
      </form>

      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>ID</TableHeaderCell>
            <TableHeaderCell>Producto</TableHeaderCell>
            <TableHeaderCell>Cantidad</TableHeaderCell>
            <TableHeaderCell>Fecha de Compra</TableHeaderCell>
            <TableHeaderCell>Acciones</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {purchases.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} align="center">
                Sin compras registradas
              </TableCell>
            </TableRow>
          ) : (
            purchases.map((purchase: Purchase) => (
              <TableRow key={purchase.id}>
                <TableCell>{purchase.id}</TableCell>
                <TableCell>{Products.find((p: Product) => p.id === purchase.productId)?.name}</TableCell>
                <TableCell>{purchase.quantity}</TableCell>
                <TableCell>{purchase.date}</TableCell>
                <TableCell>
                  <div className="flex flex-row gap-2 mb-4">
                    <button
                      className="text-blue-500"
                      onClick={() => handleEditClick(purchase.id)}
                    >
                      Editar
                    </button>
                    <button
                      className="text-red-500"
                      onClick={() => {
                        const updated = purchases.filter((c: Purchase) => c.id !== purchase.id);
                        setPurchasesState(updated);
                        setPurchases(updated);
                      }}
                    >
                      Eliminar
                    </button>
                  </div>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}