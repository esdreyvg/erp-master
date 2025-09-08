"use client";
import ImportExcel from "@/components/Archives";
import React, { useState, useEffect, ChangeEvent } from "react";

type Activo = {
  id: number;
  nombre_activo: string;
  descripcion: string;
  categoria: string;
  fecha_adquisicion: string;
  precio: string;
  estado: string;
  foto: string; // base64 string
};

const LOCAL_STORAGE_KEY = "activosList";

const initialForm: Omit<Activo, "id"> = {
  nombre_activo: "",
  descripcion: "",
  categoria: "",
  fecha_adquisicion: "",
  precio: "",
  estado: "",
  foto: "",
};

const TablesPage = () => {
  const [form, setForm] = useState(initialForm);
  const [list, setList] = useState<Activo[]>([]);
  const [editingId, setEditingId] = useState<number | null>(null);

  useEffect(() => {
    const data = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (data) setList(JSON.parse(data));
  }, []);

  useEffect(() => {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(list));
  }, [list]);

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setForm((prev) => ({
          ...prev,
          foto: ev.target?.result as string,
        }));
      };
      reader.readAsDataURL(e.target.files[0]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Validación simple
    if (
      !form.nombre_activo.trim() ||
      !form.descripcion.trim() ||
      !form.categoria.trim() ||
      !form.fecha_adquisicion.trim() ||
      !form.precio.trim() ||
      !form.estado.trim()
    ) {
      alert("Por favor completa todos los campos");
      return;
    }
    if (editingId === null) {
      setList((prev) => [
        ...prev,
        { ...form, id: Date.now() }
      ]);
    } else {
      setList((prev) =>
        prev.map((item) =>
          item.id === editingId ? { ...item, ...form } : item
        )
      );
    }
    setForm(initialForm);
    setEditingId(null);
  };

  const handleEdit = (item: Activo) => {
    setForm({ ...item });
    setEditingId(item.id);
  };

  const handleDelete = (id: number) => {
    if (window.confirm("¿Eliminar este activo?")) {
      setList((prev) => prev.filter((item) => item.id !== id));
      if (editingId === id) {
        setForm(initialForm);
        setEditingId(null);
      }
    }
  };

  const handleCancel = () => {
    setForm(initialForm);
    setEditingId(null);
  };

  <ImportExcel
  onData={(data) => {
    // Asumiendo que tu Excel tiene los nombres correctos de columnas
    setList(
      data.map((item: any, idx: number) => ({
        id: Date.now() + idx,
        nombre_activo: item.nombre_activo || "",
        descripcion: item.descripcion || "",
        categoria: item.categoria || "",
        fecha_adquisicion: item.fecha_adquisicion || "",
        precio: item.precio?.toString() || "",
        estado: item.estado || "",
        foto: "", // Excel no suele tener imágenes, puedes dejar vacío
      }))
    );
  }}
/>

  return (
    <div className="mt-8 rounded-sm border border-stroke bg-white shadow-default dark:border-strokedark dark:bg-boxdark p-8">
      <h3 className="font-medium text-black dark:text-white mb-6">
        CRUD de Activos
      </h3>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <label className="block mb-1" htmlFor="nombre_activo">Nombre Activo</label>
          <input className="w-full border rounded p-2"
            name="nombre_activo"
            id="nombre_activo"
            type="text"
            value={form.nombre_activo}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block mb-1" htmlFor="categoria">Categoría</label>
          <input className="w-full border rounded p-2"
            name="categoria"
            id="categoria"
            type="text"
            value={form.categoria}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block mb-1" htmlFor="fecha_adquisicion">Fecha Adquisición</label>
          <input className="w-full border rounded p-2"
            name="fecha_adquisicion"
            id="fecha_adquisicion"
            type="date"
            value={form.fecha_adquisicion}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block mb-1" htmlFor="precio">Precio</label>
          <input className="w-full border rounded p-2"
            name="precio"
            id="precio"
            type="number"
            value={form.precio}
            onChange={handleChange}
          />
        </div>
        <div className="md:col-span-2">
          <label className="block mb-1" htmlFor="descripcion">Descripción</label>
          <textarea className="w-full border rounded p-2"
            name="descripcion"
            id="descripcion"
            rows={2}
            value={form.descripcion}
            onChange={handleChange}
          />
        </div>
        <div>
          <label className="block mb-1" htmlFor="estado">Estado</label>
          <select
            className="w-full border rounded p-2"
            name="estado"
            id="estado"
            value={form.estado}
            onChange={handleChange}
          >
            <option value="">Selecciona...</option>
            <option value="Nuevo">Nuevo</option>
            <option value="Usado">Usado</option>
            <option value="Dañado">Dañado</option>
          </select>
        </div>
        <div>
          <label className="block mb-1" htmlFor="foto">Foto</label>
          <input
            className="w-full border rounded p-2"
            name="foto"
            id="foto"
            type="file"
            accept="image/*"
            onChange={handleFileChange}
          />
          {form.foto && (
            <img
              src={form.foto}
              alt="Preview"
              className="mt-2 h-16 object-contain border rounded"
            />
          )}
        </div>
        <div className="md:col-span-2 flex gap-4 mt-2">
          {editingId !== null ? (
            <>
              <button
                type="button"
                className="border px-6 py-2 rounded"
                onClick={handleCancel}
              >Cancelar</button>
              <button
                type="submit"
                className="bg-primary text-white px-6 py-2 rounded"
              >Actualizar</button>
            </>
          ) : (
            <button
              type="submit"
              className="bg-primary text-white px-6 py-2 rounded"
            >Guardar</button>
          )}
        </div>
      </form>
      <div className="mt-10">
        <h4 className="mb-3 font-semibold">Lista de Activos</h4>
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm border">
            <thead>
              <tr>
                <th className="p-2 border">Foto</th>
                <th className="p-2 border">Nombre</th>
                <th className="p-2 border">Categoría</th>
                <th className="p-2 border">Fecha</th>
                <th className="p-2 border">Precio</th>
                <th className="p-2 border">Estado</th>
                <th className="p-2 border">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {list.length === 0 && (
                <tr>
                  <td colSpan={7} className="text-center p-4 text-gray-500">Sin registros</td>
                </tr>
              )}
              {list.map((item) => (
                <tr key={item.id}>
                  <td className="p-2 border text-center">
                    {item.foto && <img src={item.foto} alt="foto" className="h-12 inline object-contain" />}
                  </td>
                  <td className="p-2 border">{item.nombre_activo}</td>
                  <td className="p-2 border">{item.categoria}</td>
                  <td className="p-2 border">{item.fecha_adquisicion}</td>
                  <td className="p-2 border">{item.precio}</td>
                  <td className="p-2 border">{item.estado}</td>
                  <td className="p-2 border flex gap-2">
                    <button
                      className="text-blue-600 hover:underline"
                      onClick={() => handleEdit(item)}
                    >Editar</button>
                    <button
                      className="text-red-600 hover:underline"
                      onClick={() => handleDelete(item.id)}
                    >Eliminar</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
export default TablesPage;