'use client';
import React, { useState, ChangeEvent, FormEvent } from "react";

import {
  Table,
  TableHead,
  TableHeaderCell,
  TableBody,
  TableRow,
  TableCell,
  Title,
} from "@tremor/react";
import { getSales, setSales, getDiscounts } from "@/constants/sales";
import { getProducts } from "@/constants/products";
import { Users, Roles } from "@/constants/users";

// Tipos para producto, venta y cliente
interface Product {
  id: number;
  name: string;
  price: number;
}
interface Client {
  id: number;
  name: string;
}
interface Sale {
  id: number;
  product: Product;
  quantity: number;
  client: Client;
  total: number;
  date: string;
}

// Nuevo tipo para guardar en localStorage
interface SaleStorage {
  id: number;
  productId: number;
  quantity: number;
  clientId: number;
  total: number;
  date: string;
}

type SaleForm = {
  productId: string;
  quantity: string;
  clientId: string;
};

const demoProducts: Product[] = getProducts().map((p: Product) => {
  const sale = getSales().find((s: any) => s.productId === p.id);
  return sale ? { id: p.id, name: p.name, price: sale.price } : { id: p.id, name: p.name, price: 0 };
});

const demoClients: Client[] = Users.filter(user => Roles.find((role: any) => role.id === user.roleId)?.name === "Cliente").map((user: any) => ({
  id: user.id,
  name: user.username,
}));

const Sales: React.FC = () => {
  const [sales, setSalesState] = useState<Sale[]>(() => {
    const raw = getSales();
    // Si el objeto tiene product y client, lo dejamos igual
    if (raw.length && raw[0].product && raw[0].client) return raw as Sale[];
    // Si solo tiene los IDs, reconstruimos los objetos
    return (raw as SaleStorage[]).map(sale => {
      const product = demoProducts.find(p => p.id === sale.productId) || { id: 0, name: "Desconocido", price: 0 };
      const client = demoClients.find(c => c.id === sale.clientId) || { id: 0, name: "Desconocido" };
      return {
        id: sale.id,
        product,
        quantity: sale.quantity,
        client,
        total: sale.total,
        date: sale.date,
      };
    });
  });
  const [form, setForm] = useState<SaleForm>({
    productId: "",
    quantity: "",
    clientId: "",
  });

  const handleChange = (e: ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const product = demoProducts.find(p => p.id === Number(form.productId));
    const client = demoClients.find(c => c.id === Number(form.clientId));
    if (!product || !client || !form.quantity) return;

    const newSale: Sale = {
      id: sales.length + 1,
      product,
      quantity: Number(form.quantity),
      client,
      total: product.price * Number(form.quantity),
      date: new Date().toLocaleString(),
    };
    const updatedSales = [...sales, newSale];
    setSalesState(updatedSales);
    // Guardar solo los IDs en localStorage
    setSales(updatedSales.map(sale => ({
      id: sale.id,
      productId: sale.product.id,
      quantity: sale.quantity,
      clientId: sale.client.id,
      total: sale.total,
      date: sale.date,
    })));
    setForm({ productId: "", quantity: "", clientId: "" });
  };

  return (
    <div style={{ maxWidth: 600, margin: "0 auto" }}>
      <h2>Registrar Venta</h2>
      <form onSubmit={handleSubmit} style={{ marginBottom: 20 }}>
        <select
          name="productId"
          value={form.productId}
          onChange={handleChange}
          required
        >
          <option value="">Seleccione producto</option>
          {demoProducts.map(product => (
            <option key={product.id} value={product.id}>
              {product.name} (${product.price})
            </option>
          ))}
        </select>
        <input
          type="number"
          name="quantity"
          min={1}
          placeholder="Cantidad"
          value={form.quantity}
          onChange={handleChange}
          required
        />
        <select
          name="clientId"
          value={form.clientId}
          onChange={handleChange}
          required
        >
          <option value="">Seleccione cliente</option>
          {demoClients.map(client => (
            <option key={client.id} value={client.id}>
              {client.name}
            </option>
          ))}
        </select>
        <button type="submit">Registrar</button>
      </form>

      <Title>Historial de Ventas</Title>
      <Table>
        <TableHead>
          <TableRow>
            <TableHeaderCell>ID</TableHeaderCell>
            <TableHeaderCell>Producto</TableHeaderCell>
            <TableHeaderCell>Cantidad</TableHeaderCell>
            <TableHeaderCell>Cliente</TableHeaderCell>
            <TableHeaderCell>Total</TableHeaderCell>
            <TableHeaderCell>Fecha</TableHeaderCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {sales.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} align="center">
                Sin ventas registradas
              </TableCell>
            </TableRow>
          ) : (
            sales.map((sale: Sale) => (
              <TableRow key={sale.id}>
                <TableCell>{sale.id}</TableCell>
                <TableCell>{sale.product.name}</TableCell>
                <TableCell>{sale.quantity}</TableCell>
                <TableCell>{sale.client.name}</TableCell>
                <TableCell>${sale.total}</TableCell>
                <TableCell>{sale.date}</TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
};

export default Sales;