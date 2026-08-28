"use client";

import React from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import { SalesTrendData } from "@/lib/types";
import { formatMAD } from "@/lib/utils";

interface SalesEvolutionChartProps {
  data: SalesTrendData[];
}

export function SalesEvolutionChart({ data }: SalesEvolutionChartProps) {
  return (
    <div className="h-72 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="salesGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#003883" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#003883" stopOpacity={0.0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" opacity={0.5} />
          <XAxis dataKey="date" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
          <YAxis
            stroke="#94a3b8"
            fontSize={12}
            tickLine={false}
            axisLine={false}
            tickFormatter={(v) => `${v / 1000}k MAD`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "#0f172a",
              borderColor: "#1e293b",
              borderRadius: "0.75rem",
              color: "#fff",
              fontSize: "12px",
            }}
            formatter={(val: any) => [
              formatMAD(typeof val === "number" ? val : Number(val || 0)),
              "Chiffre d'Affaires",
            ]}
          />
          <Area
            type="monotone"
            dataKey="revenueMAD"
            stroke="#003883"
            strokeWidth={3}
            fillOpacity={1}
            fill="url(#salesGrad)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
}
