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
import { getDiscounts, setDiscounts } from "@/constants/sales";

interface Discount {
  id: number;
  name: string;
  status: boolean;
  value: number;
  date: string;
}

export default function Discounts() {
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editId, setEditId] = useState<number | null>(null);
  const [discounts, setDiscountsState] = useState<Discount[]>(getDiscounts());
  const [form, setForm] = useState({ name: "", status: false, value: "", date: "" });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const target = e.target as HTMLInputElement | HTMLSelectElement;
    const { name, value, type } = target;
    let newValue: any = value;
    if (name === "status") {
      newValue = value === "true";
    } else if (type === "checkbox") {
      newValue = (target as HTMLInputElement).checked;
    }
    setForm({
      ...form,
      [name]: newValue,
    });
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let updatedDiscounts: Discount[];
    if (isEditing && editId !== null) {
      // Editar descuento existente
      updatedDiscounts = discounts.map((d: Discount) =>
        d.id === editId
          ? {
              ...d,
              name: form.name,
              status: form.status,
              value: Number(form.value),
              date: form.date,
            }
          : d
      );
      setIsEditing(false);
      setEditId(null);
      setForm({ name: "", status: false, value: "", date: "" });
    } else {
      // Agregar nuevo descuento
      if (!form.name || !form.value || !form.date) return;
      updatedDiscounts = [
        ...discounts,
        {
          id: discounts.length + 1,
          name: form.name,
          status: form.status,
          value: Number(form.value),
          date: form.date,
        },
      ];
      setForm({ name: "", status: false, value: "", date: "" });
    }
    setDiscountsState(updatedDiscounts);
    setDiscounts(updatedDiscounts);
  };

  const handleEditClick = (id: number) => {
    const discount = discounts.find((d: Discount) => d.id === id);
    if (discount) {
      setForm({
        name: discount.name,
        status: discount.status,
        value: discount.value.toString(),
        date: discount.date,
      });
      setIsEditing(true);
      setEditId(id);
    }
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <Title className="mb-4.5 text-2xl font-bold">Descuentos</Title>

      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <div className="flex flex-row gap-2 mb-4">
          <input
            className="rounded border-[1.5px] border-stroke bg-transparent py-3 px-1 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary dark:disabled:bg-black"
            type="text"
            name="name"
            placeholder="Descuento"
            value={form.name}
            onChange={handleChange}
            required
          />
          <select
            className="rounded border-[1.5px] border-stroke bg-transparent py-3 px-1 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary dark:disabled:bg-black"
            name="status"
            value={form.status ? "true" : "false"}
            onChange={handleChange}
            required
          >
            <option value="">Seleccionar estado</option>
            <option value="true">Activo</option>
            <option value="false">Inactivo</option>
          </select>
          <input
            className="rounded border-[1.5px] border-stroke bg-transparent py-3 px-1 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary dark:disabled:bg-black"
            type="text"
            name="value"
            placeholder="Valor"
            value={form.value}
            onChange={handleChange}
            required
          />
          <input
            className="rounded border-[1.5px] border-stroke bg-transparent py-3 px-1 font-medium outline-none transition focus:border-primary active:border-primary disabled:cursor-default disabled:bg-whiter dark:border-form-strokedark dark:bg-form-input dark:focus:border-primary dark:disabled:bg-black"
            type="date"
            name="date"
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
            <TableHeaderCell>Nombre</TableHeaderCell>
            <TableHeaderCell>Estado</TableHeaderCell>
            <TableHeaderCell>Valor</TableHeaderCell>
            <TableHeaderCell>Fecha</TableHeaderCell>
            <TableHeaderCell>Acciones</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {discounts.length === 0 ? (
            <TableRow>
              <TableCell colSpan={4} align="center">
                Sin descuentos
              </TableCell>
            </TableRow>
          ) : (
            discounts.map((discount: Discount) => (
              <TableRow key={discount.id}>
                <TableCell>{discount.id}</TableCell>
                <TableCell>{discount.name}</TableCell>
                <TableCell>{discount.status ? "Activo" : "Inactivo"}</TableCell>
                <TableCell>{discount.value}</TableCell>
                <TableCell>{discount.date}</TableCell>
                <TableCell>
                  <div className="flex flex-row gap-2 mb-4">
                    <button
                      className="text-blue-500"
                      onClick={() => handleEditClick(discount.id)}
                    >
                      Editar
                    </button>
                    <button
                      className="text-red-500"
                      onClick={() => {
                        const updated = discounts.filter((d: Discount) => d.id !== discount.id);
                        setDiscountsState(updated);
                        setDiscounts(updated);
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