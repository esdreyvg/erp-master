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
import { getCategories, setCategories } from "@/constants/products";

interface Category {
  id: number;
  name: string;
}

export default function Categories() {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [categories, setCategoriesState] = useState<Category[]>(getCategories());
  const [form, setForm] = useState({ name: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let updatedCategories: Category[];
    if (isEditing && editId !== null) {
      // Editar categoria existente
      updatedCategories = categories.map((c: Category) =>
        c.id === editId
          ? { ...c, name: form.name }
          : c
      );
      setIsEditing(false);
      setEditId(null);
      setForm({ name: "" });
    } else {
      // Agregar nueva categoria
      if (!form.name) return;
      updatedCategories = [
        ...categories,
        {
          id: categories.length + 1,
          name: form.name,
        },
      ];
      setForm({ name: "" });
    }
    setCategoriesState(updatedCategories);
    setCategories(updatedCategories);
  };

  const handleEditClick = (id: number) => {
    const category = categories.find((c: Category) => c.id === id);
    if (category) {
      setForm({ name: category.name });
      setIsEditing(true);
      setEditId(id);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <Title className="mb-4.5 text-2xl font-bold">Categoría</Title>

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
            <TableHeaderCell>Acciones</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {categories.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} align="center">
                Sin categorías
              </TableCell>
            </TableRow>
          ) : (
            categories.map((category: Category) => (
              <TableRow key={category.id}>
                <TableCell>{category.id}</TableCell>
                <TableCell>{category.name}</TableCell>
                <TableCell>
                  <div className="flex flex-row gap-2 mb-4">
                    <button
                      className="text-blue-500"
                      onClick={() => handleEditClick(category.id)}
                    >
                      Editar
                    </button>
                    <button
                      className="text-red-500"
                      onClick={() => {
                        const updated = categories.filter((c: Category) => c.id !== category.id);
                        setCategoriesState(updated);
                        setCategories(updated);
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