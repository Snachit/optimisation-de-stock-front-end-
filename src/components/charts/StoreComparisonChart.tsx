"use client";

import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, Legend, CartesianGrid } from "recharts";
import { StoreComparisonData } from "@/lib/types";

interface StoreComparisonChartProps {
  data: StoreComparisonData[];
}

export function StoreComparisonChart({ data }: StoreComparisonChartProps) {
  const chartData = data.map((d) => ({
    name: d.storeName.replace("Carrefour ", ""),
    lowStock: d.lowStockItems,
    outOfStock: d.outOfStockItems,
  }));

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
          <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} />
          <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0f172a",
              borderColor: "#1e293b",
              borderRadius: "0.75rem",
              color: "#fff",
              fontSize: "12px",
            }}
          />
          <Legend verticalAlign="top" align="right" wrapperStyle={{ fontSize: "12px", paddingBottom: "10px" }} />
          <Bar dataKey="lowStock" name="Stock Faible" fill="#f59e0b" radius={[6, 6, 0, 0]} />
          <Bar dataKey="outOfStock" name="Ruptures" fill="#f43f5e" radius={[6, 6, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
