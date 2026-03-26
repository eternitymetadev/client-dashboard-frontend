"use client"

import { Card, CardContent } from "@/components/ui/card"
import {
  Warehouse,
  Building2,
  Users,
  Package,
  Scale,
  FileText,
  Truck,
  TrendingUp,
  TrendingDown,
} from "lucide-react"
import { cn } from "@/lib/utils"

interface KpiCardProps {
  title: string
  value: string | number
  icon: React.ElementType
  trend?: {
    value: number
    isPositive: boolean
  }
  color?: "teal" | "blue" | "emerald" | "amber" | "green"
}

function KpiCard({ title, value, icon: Icon, trend, color = "teal" }: KpiCardProps) {
  const colorClasses = {
    teal: "bg-teal-50 text-teal-600",
    blue: "bg-blue-50 text-blue-600",
    emerald: "bg-emerald-50 text-emerald-600",
    amber: "bg-amber-50 text-amber-500",
    green: "bg-green-50 text-green-600",
  }

  const formatNumber = (val: any) => Number(val || 0).toLocaleString()

  return (
    <Card className="border-border/40 bg-card shadow-sm">
      <CardContent className="p-4">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-muted-foreground">{title}</p>
          <div className={cn("rounded-lg p-2", colorClasses[color])}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
        <p className="mt-2 text-2xl font-bold text-foreground">
          {typeof value === "number" ? formatNumber(value) : value}
        </p>
        {trend && (
          <div className="mt-2 flex items-center gap-1.5">
            <span className={cn(
              "flex items-center gap-0.5 text-xs font-medium",
              trend.isPositive ? "text-emerald-600" : "text-red-500"
            )}>
              {trend.isPositive ? (
                <TrendingUp className="h-3 w-3" />
              ) : (
                <TrendingDown className="h-3 w-3" />
              )}
              {trend.value}%
            </span>
            <span className="text-xs text-muted-foreground">vs last month</span>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

interface KpiCardsProps {
  data: {
    warehouseCount: number
    clientCount: number
    customerCount: number
    qtyCaseTotal: number
    qtyKlMtTotal: number
    invoiceCount: number
    lrCount: number
  }
}
export function KpiCards({ data }: KpiCardsProps) {
  console.log("KPI Cards Data:", data.warehouseCount);
  const num = (val: any) => Number(val || 0)

  const cards: KpiCardProps[] = [
    {
      title: "Warehouses",
      value: num(data.warehouseCount),
      icon: Warehouse,
      trend: { value: 8, isPositive: true },
      color: "teal",
    },
    {
      title: "Clients",
      value: num(data.clientCount),
      icon: Building2,
      trend: { value: 12, isPositive: true },
      color: "blue",
    },
    {
      title: "Customers",
      value: num(data.customerCount),
      icon: Users,
      trend: { value: 5, isPositive: true },
      color: "teal",
    },
    {
      title: "Qty Cases",
      value: num(data.qtyCaseTotal),
      icon: Package,
      trend: { value: 3, isPositive: false },
      color: "amber",
    },
    {
      title: "Qty KL/MT",
      value: `${num(data.qtyKlMtTotal).toLocaleString()} MT`,
      icon: Scale,
      trend: { value: 7, isPositive: true },
      color: "amber",
    },
    {
      title: "Invoices",
      value: num(data.invoiceCount),
      icon: FileText,
      trend: { value: 15, isPositive: true },
      color: "emerald",
    },
    {
      title: "LR Count",
      value: num(data.lrCount),
      icon: Truck,
      trend: { value: 9, isPositive: true },
      color: "green",
    },
  ]

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7">
      {cards.map((card) => (
        <KpiCard key={card.title} {...card} />
      ))}
    </div>
  )
}
