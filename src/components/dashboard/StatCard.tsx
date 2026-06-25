"use client";
import { ReactNode } from "react";

interface StatCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  theme: {
    bg: string;
    light: string;
    text: string;
  };
}

export default function StatCard({ title, value, icon, theme }: StatCardProps) {
  return (
    <div className={`${theme.bg} rounded-2xl p-6 shadow-lg flex items-center justify-between`}>
      <div>
        <p className={`text-sm font-medium ${theme.text}`}>{title}</p>
        <h2 className="mt-1 text-4xl font-extrabold text-white tracking-tight">{value}</h2>
      </div>
      <div className={`${theme.light} rounded-xl p-4 text-white`}>
        {icon}
      </div>
    </div>
  );
}