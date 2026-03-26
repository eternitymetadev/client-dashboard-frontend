"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { KpiCards } from "@/components/dashboard/kpi-cards"
import { Filters, FilterState } from "@/components/dashboard/filters"
import { PieChartCard } from "@/components/dashboard/charts/pie-chart-card"
import { BarChartCard } from "@/components/dashboard/charts/bar-chart-card"
import { ProgressBarChart } from "@/components/dashboard/charts/progress-bar-chart"
import { DelayReasonsCard } from "@/components/dashboard/charts/delay-reasons-card"
import { useDashboardData } from "@/hooks/use-dashboard-data"
import { useState } from "react"

export default function DashboardPage() {
  const [filters, setFilters] = useState<FilterState>({
    company: "all",
    warehouse: "all",
    takenCare: "All",
    dateRange: "30d",
  })
  const { data, loading, error } = useDashboardData(filters)

  if (loading) {
    return (
      <DashboardLayout
        title="Logistics Dashboard"
        description="Real-time performance analytics and KPIs"
        breadcrumb="Dashboard"
      >
        <div className="flex items-center justify-center h-64">
          <p>Loading...</p>
        </div>
      </DashboardLayout>
    )
  }

  if (error) {
    return (
      <DashboardLayout
        title="Logistics Dashboard"
        description="Real-time performance analytics and KPIs"
        breadcrumb="Dashboard"
      >
        <div className="flex items-center justify-center h-64">
          <p>Error: {error}</p>
        </div>
      </DashboardLayout>
    )
  }

  if (!data) return null

  return (
    <DashboardLayout
      title="Logistics Dashboard"
      description="Real-time performance analytics and KPIs"
      breadcrumb="Dashboard"
    >
      <div className="space-y-6">
        <Filters filters={filters} onFilterChange={setFilters} />
        <KpiCards data={data.kpiData} />
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          <PieChartCard
            title="Order to Invoice Performance"
            data={data.orderToInvoiceData}
          />
          <PieChartCard
            title="Invoice to Delivery Performance"
            data={data.invoiceToDeliveryData}
          />
          <PieChartCard
            title="Order to Delivery Performance"
            data={data.orderToDeliveryData}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <ProgressBarChart
            title="Top On-Time Companies"
            data={data.topOnTimeCompanies}
          />
          <DelayReasonsCard
            title="Delay Reasons Breakdown"
            data={data.delayReasons}
          />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <BarChartCard
            title="Consignment Delay Breakdown (Days)"
            data={data.consignmentDelayData.map((d) => ({
              name: d.range,
              value: d.count,
            }))}
            dataKey="value"
            color="var(--color-chart-5)"
          />
          <BarChartCard
            title="State Wise Box Handling"
            data={data.stateWiseHandling.map((d) => ({
              name: d.state,
              value: d.cases,
            }))}
            dataKey="value"
          />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <BarChartCard
            title="Transporter Handling Volume"
            data={data.transporterVolume.map((d) => ({
              name: d.name.split(" ")[0],
              value: d.volume,
            }))}
            dataKey="value"
            horizontal
            color="var(--color-chart-1)"
          />
          <BarChartCard
            title="Company Wise Quantity (Cases)"
            data={data.companyQuantityData.map((d) => ({
              name: d.name,
              value: d.cases,
            }))}
            dataKey="value"
          />
        </div>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <BarChartCard
            title="Pending POD by Warehouse"
            data={data.pendingPodByWarehouse.map((d) => ({
              name: d.warehouse,
              value: d.pending,
            }))}
            dataKey="value"
            color="var(--color-chart-3)"
          />
          <PieChartCard title="POD Status Overview" data={data.podStatusData} />
        </div>
      </div>
    </DashboardLayout>
  )
}
