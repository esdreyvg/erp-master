"use client";
import { loadExcelDataFunc } from "@/components/Archives";
import React, { useEffect, useState } from "react";
import { BarChart, DonutChart, Card, Title } from "@tremor/react";

export default function ActivosGraficosTremor() {
  const [data, setData] = useState<any[]>([]);
  
  useEffect(() => {
    loadExcelDataFunc('/activos.xlsx').then((data) => {
      setData(data)
    });
  }, []);

  // Procesar datos para las gráficas
  const activosPorCategoria = Object.values(
    data.reduce((acc: any, item: any) => {
      if (!acc[item.categoria])
        acc[item.categoria] = { categoria: item.categoria, cantidad: 0 };
      acc[item.categoria].cantidad++;
      return acc;
    }, {})
  );

  const activosPorEstado = Object.values(
    data.reduce((acc: any, item: any) => {
      if (!acc[item.estado])
        acc[item.estado] = { estado: item.estado, cantidad: 0 };
      acc[item.estado].cantidad++;
      return acc;
    }, {})
  );

  const preciosPorCategoria = Object.values(
    data.reduce((acc: any, item: any) => {
      if (!acc[item.categoria])
        acc[item.categoria] = { categoria: item.categoria, total: 0 };
      acc[item.categoria].total += parseFloat(item.precio || "0");
      return acc;
    }, {})
  );

  return (
    <div className="max-w-4xl mx-auto py-10 px-4">
      <Title>Gráficos de Activos</Title>
      <div className="grid gap-8 md:grid-cols-2 mt-8">
        <Card>
          <Title>Activos por Categoría</Title>
          <BarChart
            data={activosPorCategoria as any}
            index="categoria"
            categories={["cantidad"]}
            colors={["blue"]}
            yAxisWidth={48}
            showLegend={false}
            showAnimation
          />
        </Card>
        <Card>
          <Title>Activos por Estado</Title>
          <DonutChart
            data={activosPorEstado as any}
            category="cantidad"
            index="estado"
            colors={["cyan", "yellow", "rose", "green", "indigo"]}
            showAnimation
            variant="pie"
            valueFormatter={(v) => `${v} activos`}
          />
        </Card>
        <Card className="md:col-span-2">
          <Title>Total (Bs.) por Categoría</Title>
          <BarChart
            data={preciosPorCategoria as any}
            index="categoria"
            categories={["total"]}
            colors={["orange"]}
            yAxisWidth={48}
            showLegend={false}
            showAnimation
          />
        </Card>
      </div>
    </div>
  );
}