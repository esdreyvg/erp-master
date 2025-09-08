"use client";
import React, { useEffect, useState } from "react";
import { AreaChart, Card, Title, Button } from "@tremor/react";
import { loadExcelDataFunc } from "@/components/Archives";

type Mantenimiento = {
  equipo: string;
  descripcion: string;
  correo: string;
  estado: string;
};

const LOCAL_STORAGE_KEY = "mantenimientoList";
const PAGE_SIZE = 10;

export default function MantenimientoGraficosTremor() {
  const [data, setData] = useState<Mantenimiento[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  
  useEffect(() => {
    loadExcelDataFunc('/mantenimientos.xlsx').then((data) => setData(data as Mantenimiento[]));
  }, []);

  // Procesar datos para el área
  const equipos = Array.from(new Set(data.map((item) => item.equipo)));
  const estados = Array.from(new Set(data.map((item) => item.estado)));

  const areaData = equipos.map((equipo) => {
    const mantenimientos = data.filter((item) => item.equipo === equipo);
    const estadoCounts: Record<string, number> = {};
    estados.forEach((estado) => {
      estadoCounts[estado] = mantenimientos.filter((item) => item.estado === estado).length;
    });
    return {
      equipo,
      ...estadoCounts,
    };
  });

  // Paginación
  const totalPages = Math.ceil(data.length / PAGE_SIZE);
  const paginatedData = data.slice((currentPage - 1) * PAGE_SIZE, currentPage * PAGE_SIZE);

  const handlePrevPage = () => setCurrentPage((p) => Math.max(1, p - 1));
  const handleNextPage = () => setCurrentPage((p) => Math.min(totalPages, p + 1));
  const handlePageSelect = (page: number) => setCurrentPage(page);

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <Title>Gráfica de Área - Mantenimientos</Title>
      <Card className="mt-8">
        <Title className="mb-4">Cantidad de Mantenimientos por Equipo y Estado</Title>
        <AreaChart
          data={areaData}
          index="equipo"
          categories={estados}
          colors={["blue", "green", "yellow", "rose", "indigo", "cyan"]}
          yAxisWidth={48}
          showLegend
          showAnimation
          valueFormatter={(v) => `${v} mantenimiento(s)`}
        />
      </Card>
      <div className="mt-10">
        <Title className="mb-2">Detalle de Datos</Title>
        <table className="min-w-full text-sm border">
          <thead>
            <tr>
              <th className="p-2 border">Equipo</th>
              <th className="p-2 border">Descripción</th>
              <th className="p-2 border">Correo</th>
              <th className="p-2 border">Estado</th>
            </tr>
          </thead>
          <tbody>
            {paginatedData.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center p-4 text-gray-500">Sin registros</td>
              </tr>
            ) : (
              paginatedData.map((item, idx) => (
                <tr key={idx}>
                  <td className="p-2 border">{item.equipo}</td>
                  <td className="p-2 border">{item.descripcion}</td>
                  <td className="p-2 border">{item.correo}</td>
                  <td className="p-2 border">{item.estado}</td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}