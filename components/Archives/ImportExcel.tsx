"use client";
import React from "react";
import * as XLSX from "xlsx";

type Props = {
  onData: (data: any[]) => void;
};

export default function ImportExcel({ onData }: Props) {
  const handleFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (evt) => {
      const bstr = evt.target?.result;
      const wb = XLSX.read(bstr, { type: "binary" });
      const wsname = wb.SheetNames[0];
      const ws = wb.Sheets[wsname];
      const data = XLSX.utils.sheet_to_json(ws, { defval: "" });
      onData(data); // Entrega los datos al CRUD
    };
    reader.readAsBinaryString(file);
  };

  return (
    <div className="mb-4">
      <label className="block mb-1 font-medium">Importar archivo Excel de Activos:</label>
      <input type="file" accept=".xlsx,.xls" onChange={handleFile} />
    </div>
  );
}