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
import { getProducts, setProducts, getCategories } from "@/constants/products";

// Solución: Añadir tipado explícito para los parámetros de los callbacks
// Tipos para producto y categoría
interface Product {
  id: number;
  name: string;
  stock: number;
  category: number;
}
interface Category {
  id: number;
  name: string;
}

export default function Inventory() {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [products, setProductsState] = useState<Product[]>(getProducts());
  const [form, setForm] = useState({ name: "", stock: "", category: 0 });

  const Categories: Category[] = getCategories();

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let updatedProducts: Product[];
    if (isEditing && editId !== null) {
      // Editar producto existente
      updatedProducts = products.map((p: Product) =>
        p.id === editId
          ? {
              ...p,
              name: form.name,
              stock: Number(form.stock),
              category: Number(form.category),
            }
          : p
      );
      setIsEditing(false);
      setEditId(null);
      setForm({ name: "", stock: "", category: 0 });
    } else {
      // Agregar nuevo producto
      if (!form.name || !form.stock) return;
      updatedProducts = [
        ...products,
        {
          id: products.length + 1,
          name: form.name,
          stock: Number(form.stock),
          category: Number(form.category),
        },
      ];
      setForm({ name: "", stock: "", category: 0 });
    }
    setProductsState(updatedProducts);
    setProducts(updatedProducts);
  };

  const handleEditClick = (id: number) => {
    const product = products.find((p: Product) => p.id === id);
    if (product) {
      setForm({
        name: product.name,
        stock: product.stock.toString(),
        category: product.category,
      });
      setIsEditing(true);
      setEditId(id);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <Title className="mb-4.5 text-2xl font-bold">Inventario</Title>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <div className="flex flex-row gap-2 mb-4">
          <input
            className="rounded border-[1.5px] border-stroke bg-transparent py-3 px-1 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary dark:disabled:bg-black"
            type="text"
            name="name"
            placeholder="Nombre del producto"
            value={form.name}
            onChange={handleChange}
            required
          />
          <input
            className="rounded border-[1.5px] border-stroke bg-transparent py-3 px-1 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary dark:disabled:bg-black"
            type="number"
            name="stock"
            placeholder="Stock"
            value={form.stock}
            onChange={handleChange}
            required
          />
          <select
            className="rounded border-[1.5px] border-stroke bg-transparent py-3 px-1 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary dark:disabled:bg-black"
            name="category"
            value={form.category}
            onChange={handleChange}
            required
          >
            <option value="">Seleccionar categoría</option>
            {Categories.map((category: Category) => (
              <option key={category.id} value={category.id}>
                {category.name}
              </option>
            ))}
          </select>
          <button className="justify-center rounded bg-primary p-3 font-medium text-gray" type="submit">
            {isEditing ? "Guardar" : "Agregar"}
          </button>
        </div>
      </form>

      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>ID</TableHeaderCell>
            <TableHeaderCell>Nombre</TableHeaderCell>
            <TableHeaderCell>Stock</TableHeaderCell>
            <TableHeaderCell>Categoría</TableHeaderCell>
            <TableHeaderCell>Acciones</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} align="center">
                Sin productos
              </TableCell>
            </TableRow>
          ) : (
            products.map((product: Product) => (
              <TableRow key={product.id}>
                <TableCell>{product.id}</TableCell>
                <TableCell>{product.name}</TableCell>
                <TableCell>{product.stock}</TableCell>
                <TableCell>{Categories.find((cat: Category) => cat.id === product.category)?.name}</TableCell>
                <TableCell>
                  <div className="flex flex-row gap-2 mb-4">
                    <button
                      className="text-blue-500"
                      onClick={() => handleEditClick(product.id)}
                    >
                      Editar
                    </button>
                    <button
                      className="text-red-500"
                      onClick={() =>
                        setProducts(products.filter((p: Product) => p.id !== product.id))
                      }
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