"use client";

import React from "react";
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { formatMAD } from "@/lib/utils";

interface TopSellersChartProps {
  data: { id: string; name: string; category: string; salesCount: number; revenueMAD: number }[];
}

export function TopSellersChart({ data }: TopSellersChartProps) {
  const chartData = data.map((item) => ({
    name: item.name.length > 20 ? `${item.name.substring(0, 18)}...` : item.name,
    fullTitle: item.name,
    sales: item.salesCount,
    revenue: item.revenueMAD,
  }));

  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} layout="vertical" margin={{ top: 10, right: 20, left: 40, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#e2e8f0" opacity={0.5} />
          <XAxis type="number" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={11} tickLine={false} axisLine={false} width={130} />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0f172a",
              borderColor: "#1e293b",
              borderRadius: "0.75rem",
              color: "#fff",
              fontSize: "12px",
            }}
            formatter={(val: any, name: any) => [
              name === "revenue"
                ? formatMAD(typeof val === "number" ? val : Number(val || 0))
                : typeof val === "number"
                  ? val
                  : Number(val || 0),
              name === "revenue" ? "Revenu MAD" : "Unités vendues",
            ]}
          />
          <Bar dataKey="sales" fill="#003883" radius={[0, 8, 8, 0]} barSize={20} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
