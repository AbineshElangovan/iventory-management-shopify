import { Package, BarChart3, AlertTriangle, CheckCircle } from "lucide-react";
import { prisma } from "@/lib/prisma";

// ── Themes ──────────────────────────────────────────────────────────────────
const cardThemes = [
  { bg: "bg-violet-600", light: "bg-white/20", text: "text-violet-200" },
  { bg: "bg-sky-500",    light: "bg-white/20", text: "text-sky-100"    },
  { bg: "bg-rose-500",   light: "bg-white/20", text: "text-rose-100"   },
  { bg: "bg-emerald-500",light: "bg-white/20", text: "text-emerald-100"},
];

const avatarColors = [
  "bg-violet-200 text-violet-800",
  "bg-sky-200 text-sky-800",
  "bg-emerald-200 text-emerald-800",
  "bg-amber-200 text-amber-800",
  "bg-rose-200 text-rose-800",
  "bg-pink-200 text-pink-800",
  "bg-indigo-200 text-indigo-800",
  "bg-teal-200 text-teal-800",
];

// ── Sub-components ───────────────────────────────────────────────────────────
function StatCard({ title, value, icon, theme }: {
  title: string; value: string; icon: React.ReactNode;
  theme: typeof cardThemes[0];
}) {
  return (
    <div className={`${theme.bg} rounded-2xl p-6 shadow-md flex items-center justify-between gap-4 min-h-[130px] min-w-0`}>
      <div className="min-w-0 flex-1">
        <p className={`text-xs font-semibold uppercase tracking-widest ${theme.text} truncate`}>{title}</p>
        <h2 className="mt-2 text-3xl sm:text-4xl font-extrabold text-white tracking-tight leading-none truncate">{value}</h2>
      </div>
      <div className={`${theme.light} rounded-xl p-4 text-white shrink-0 flex items-center justify-center`}>{icon}</div>
    </div>
  );
}

function ProductAvatar({ name, index }: { name: string; index: number }) {
  const initials = name.split(" ").slice(0, 2).map((w) => w[0]).join("").toUpperCase();
  const color = avatarColors[index % avatarColors.length];
  return (
    <div className={`w-11 h-11 rounded-xl ${color} flex items-center justify-center text-sm font-bold shrink-0 mx-auto`}>
      {initials}
    </div>
  );
}

function ActionBadge({ action }: { action: string }) {
  const isAdded = action.toLowerCase() === "added";
  return isAdded ? (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-3 py-1.5 text-xs font-bold text-emerald-800">
      <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block" />Added
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-100 px-3 py-1.5 text-xs font-bold text-rose-800">
      <span className="w-2 h-2 rounded-full bg-rose-500 inline-block" />Reduced
    </span>
  );
}

function QtyBadge({ qty }: { qty: number }) {
  const pos = qty >= 0;
  return (
    <span className={`inline-block rounded-lg px-3 py-1.5 text-sm font-extrabold ${
      pos ? "bg-emerald-100 text-emerald-800" : "bg-rose-100 text-rose-700"
    }`}>
      {pos ? `+${qty}` : qty}
    </span>
  );
}

function StatusBadge({ status }: { status: string }) {
  const map: Record<string, string> = {
    critical: "bg-rose-100 text-rose-800 border border-rose-300",
    low:      "bg-amber-100 text-amber-800 border border-amber-300",
    active:   "bg-emerald-100 text-emerald-800 border border-emerald-300",
    draft:    "bg-gray-200 text-gray-700 border border-gray-300",
  };
  const label = status.charAt(0).toUpperCase() + status.slice(1);
  return (
    <span className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-bold ${map[status.toLowerCase()] ?? "bg-gray-100 text-gray-600"}`}>
      {label}
    </span>
  );
}

function StockBar({ stock, max = 10 }: { stock: number; max?: number }) {
  const pct = Math.min((stock / max) * 100, 100);
  const color = stock <= 3 ? "bg-rose-500" : stock <= 6 ? "bg-amber-400" : "bg-emerald-400";
  return (
    <div className="flex items-center gap-4">
      <span className="text-xl font-extrabold text-gray-900 w-6 shrink-0">{stock}</span>
      <div className="h-2.5 rounded-full bg-gray-200 w-24">
        <div className={`h-2.5 rounded-full ${color}`} style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}

function SectionHeader({ title, accentBar, headerBg }: {
  title: string; accentBar: string; headerBg: string;
}) {
  return (
    <div className={`${headerBg} px-6 py-5 flex items-center gap-4 border-b-2 border-gray-200`}>
      <div className={`w-2 h-7 rounded-full ${accentBar} shrink-0`} />
      <h2 className="text-lg font-extrabold text-gray-900 tracking-tight">{title}</h2>
    </div>
  );
}

function TH({ children, center = false }: { children: string; center?: boolean }) {
  return (
    <th className={`px-6 py-4 text-xs font-bold uppercase tracking-widest text-gray-700 bg-gray-100 ${center ? "text-center" : "text-left"}`}>
      {children}
    </th>
  );
}

function EmptyRow({ cols, message }: { cols: number; message: string }) {
  return (
    <tr>
      <td colSpan={cols} className="px-6 py-12 text-center text-gray-400 text-sm">
        {message}
      </td>
    </tr>
  );
}

function formatDate(date: Date): string {
  const now = new Date();
  const diff = now.getTime() - date.getTime();
  const hours = Math.floor(diff / 3_600_000);
  const days = Math.floor(diff / 86_400_000);
  if (hours < 1) return "Just now";
  if (hours < 24) return `Today, ${date.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" })}`;
  if (days === 1) return "Yesterday";
  return `${days} days ago`;
}

// ── Page ─────────────────────────────────────────────────────────────────────
export default async function DashboardPage() {
  // Fetch all dashboard data in parallel
  const [
    totalProducts,
    totalInventory,
    lowStockProducts,
    activeProducts,
    recentLogs,
    recentProducts,
    settings,
  ] = await Promise.all([
    prisma.product.count(),
    prisma.product.aggregate({ _sum: { quantity: true } }),
    prisma.product.findMany({
      where: { quantity: { lte: 10 } },
      orderBy: { quantity: "asc" },
      take: 10,
    }),
    prisma.product.count({ where: { status: "active" } }),
    prisma.inventoryLog.findMany({
      take: 5,
      orderBy: { createdAt: "desc" },
      include: { product: true },
    }),
    prisma.product.findMany({
      take: 4,
      orderBy: { createdAt: "desc" },
    }),
    prisma.settings.findFirst(),
  ]);

  const lowStockThreshold = settings?.lowStockThreshold ?? 10;
  const totalInventoryVal = totalInventory._sum.quantity ?? 0;

  const stats = [
    { title: "Total Products",     value: totalProducts.toLocaleString(),      icon: <Package size={26} />       },
    { title: "Total Inventory",    value: totalInventoryVal.toLocaleString(),   icon: <BarChart3 size={26} />     },
    { title: "Low Stock Products", value: lowStockProducts.length.toString(),   icon: <AlertTriangle size={26} /> },
    { title: "Active Products",    value: activeProducts.toLocaleString(),      icon: <CheckCircle size={26} />   },
  ];

  return (
    <div className="min-h-full bg-slate-100 px-4 py-8 sm:px-6 md:px-8">
      <div className="max-w-7xl mx-auto w-full">

        {/* Page heading */}
        <div className="mb-10">
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 tracking-tight">Dashboard</h1>
          <p className="mt-2 text-sm text-gray-600">Welcome back! Manage your Shopify inventory efficiently.</p>
        </div>

        {/* Stat cards */}
        <div className="mb-14 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s, i) => (
            <StatCard key={s.title} {...s} theme={cardThemes[i]} />
          ))}
        </div>

        {/* Recent Inventory Activities */}
        <div className="rounded-2xl bg-white shadow-md border border-gray-200 overflow-hidden mb-12">
          <SectionHeader title="Recent Inventory Activities" accentBar="bg-violet-600" headerBg="bg-violet-50" />
          <div className="p-5">
            <div className="rounded-xl overflow-hidden border border-gray-200">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[640px]">
                  <thead>
                    <tr>
                      <TH center>Image</TH>
                      <TH>Product</TH>
                      <TH>SKU</TH>
                      <TH>Action</TH>
                      <TH>Quantity Change</TH>
                      <TH>Date</TH>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-100">
                    {recentLogs.length === 0 ? (
                      <EmptyRow cols={6} message="No inventory activity yet. Add products and log changes to see them here." />
                    ) : (
                      recentLogs.map((log, i) => {
                        const change = log.newQuantity - log.oldQuantity;
                        return (
                          <tr key={log.id} className="hover:bg-violet-50 transition-colors duration-150 cursor-pointer">
                            <td className="px-6 py-4">
                              <ProductAvatar name={log.product.title} index={i} />
                            </td>
                            <td className="px-6 py-4">
                              <span className="font-bold text-sm text-gray-900">{log.product.title}</span>
                            </td>
                            <td className="px-6 py-4 font-mono text-xs font-semibold text-gray-600">{log.product.sku || "—"}</td>
                            <td className="px-6 py-4"><ActionBadge action={log.action} /></td>
                            <td className="px-6 py-4"><QtyBadge qty={change} /></td>
                            <td className="px-6 py-4 text-sm font-medium text-gray-700">{formatDate(log.createdAt)}</td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Low Stock Products */}
        <div className="rounded-2xl bg-white shadow-md border border-gray-200 overflow-hidden mb-12">
          <SectionHeader
            title={`Low Stock Products — Threshold: ≤${lowStockThreshold} (Sorted by Stock)`}
            accentBar="bg-rose-500"
            headerBg="bg-rose-50"
          />
          <div className="p-5">
            <div className="rounded-xl overflow-hidden border border-gray-200">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[560px]">
                  <thead>
                    <tr>
                      <TH center>Image</TH>
                      <TH>Product</TH>
                      <TH>SKU</TH>
                      <TH>Current Stock</TH>
                      <TH>Status</TH>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-100">
                    {lowStockProducts.length === 0 ? (
                      <EmptyRow cols={5} message="Great! No low stock products at the moment." />
                    ) : (
                      lowStockProducts.map((p, i) => {
                        const stockStatus = p.quantity <= 3 ? "critical" : "low";
                        return (
                          <tr key={p.id} className="hover:bg-rose-50 transition-colors duration-150 cursor-pointer">
                            <td className="px-6 py-4">
                              <ProductAvatar name={p.title} index={i + 10} />
                            </td>
                            <td className="px-6 py-4">
                              <span className="font-bold text-sm text-gray-900">{p.title}</span>
                            </td>
                            <td className="px-6 py-4 font-mono text-xs font-semibold text-gray-600">{p.sku || "—"}</td>
                            <td className="px-6 py-4">
                              <StockBar stock={p.quantity} max={lowStockThreshold} />
                            </td>
                            <td className="px-6 py-4"><StatusBadge status={stockStatus} /></td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Recently Added Products */}
        <div className="rounded-2xl bg-white shadow-md border border-gray-200 overflow-hidden mb-12">
          <SectionHeader title="Recently Added Products" accentBar="bg-emerald-500" headerBg="bg-emerald-50" />
          <div className="p-5">
            <div className="rounded-xl overflow-hidden border border-gray-200">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[520px]">
                  <thead>
                    <tr>
                      <TH center>Image</TH>
                      <TH>Product</TH>
                      <TH>Vendor</TH>
                      <TH>Stock</TH>
                      <TH>Status</TH>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-100">
                    {recentProducts.length === 0 ? (
                      <EmptyRow cols={5} message="No products added yet. Go to Products to add your first product." />
                    ) : (
                      recentProducts.map((p, i) => (
                        <tr key={p.id} className="hover:bg-emerald-50 transition-colors duration-150 cursor-pointer">
                          <td className="px-6 py-4">
                            <ProductAvatar name={p.title} index={i + 20} />
                          </td>
                          <td className="px-6 py-4">
                            <span className="font-bold text-sm text-gray-900">{p.title}</span>
                          </td>
                          <td className="px-6 py-4 text-sm font-semibold text-gray-700">{p.vendor || "—"}</td>
                          <td className="px-6 py-4 font-extrabold text-sm text-gray-900">{p.quantity.toLocaleString()}</td>
                          <td className="px-6 py-4"><StatusBadge status={p.status} /></td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        <div className="h-6" />
      </div>
    </div>
  );
}