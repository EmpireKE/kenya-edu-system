"use client";

import * as React from "react";
import * as RechartsPrimitive from "recharts";

import { cn } from "@/lib/utils";

export type ChartConfig = {
  [k in string]: {
    label?: React.ReactNode;
    icon?: React.ComponentType;
  }
};

const ChartContext = React.createContext<{config: ChartConfig} | null>(null);

export function ChartContainer({
  children,
  config,
  className,
}: any) {
  return (
    <ChartContext.Provider value={{ config }}>
      <div className={cn("flex aspect-video justify-center text-xs", className)}>
        <RechartsPrimitive.ResponsiveContainer>
          {children}
        </RechartsPrimitive.ResponsiveContainer>
      </div>
    </ChartContext.Provider>
  );
}

export const ChartTooltip = RechartsPrimitive.Tooltip;

export function ChartTooltipContent({ active, payload }: any) {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-white border p-2 rounded shadow-md text-xs">
      {payload.map((item: any) => (
        <div key={item.dataKey} className="flex gap-2">
          <span className="font-bold">{item.name}:</span>
          <span>{item.value}</span>
        </div>
      ))}
    </div>
  );
}

export function ChartLegend({ children }: any) {
  return <div className="flex gap-4 justify-center">{children}</div>;
}

export function ChartLegendContent() {
  return null;
}

export function ChartStyle() {
  return null;
}