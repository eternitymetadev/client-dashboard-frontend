"use client"

import { useEffect, useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { KpiCards } from "@/components/dashboard/kpi-cards"
import { Filters, FilterState } from "@/components/dashboard/filters"
import { PieChartCard } from "@/components/dashboard/charts/pie-chart-card"
import { BarChartCard } from "@/components/dashboard/charts/bar-chart-card"
import { ProgressBarChart } from "@/components/dashboard/charts/progress-bar-chart"
import { DelayReasonsCard } from "@/components/dashboard/charts/delay-reasons-card"

export default function DashboardPage() {
  const [filters, setFilters] = useState<FilterState>({
    company: "all",
    warehouse: "all",
    takenCare: "All",
    dateRange: "30d",
  })

  const [data, setData] = useState<any>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
console.log("🎯 DashboardPage data:", data);
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        setLoading(true)

        // (Optional) send filters to API
        const params = new URLSearchParams({
          company: filters.company,
          warehouse: filters.warehouse,
          takenCare: filters.takenCare,
          dateRange: filters.dateRange,
        })

        const res = await fetch(
          `http://127.0.0.1:8000/api/dashboard?${params.toString()}`
        )

        if (!res.ok) throw new Error("Failed to fetch data")

        const json = await res.json()

        const num = (val: any) => Number(val || 0)

        // 🔥 TRANSFORM API RESPONSE
        const transformed = {
          // KPI Cards
          kpiData: {
            warehouseCount: num(json.cards?.warehouseCount),
            clientCount: num(json.cards?.clientCount),
            customerCount: num(json.cards?.customerCount),
            qtyCaseTotal: num(json.cards?.qtyCaseTotal),
            qtyKlMtTotal: num(json.cards?.qtyKlMtTotal),
            invoiceCount: num(json.cards?.invoiceCount),
            lrCount: num(json.cards?.lrCount),
          },
          
          // Pie Charts
          orderToInvoiceData: [
            { name: "On Time", value: json.order_to_invoice?.on_time?.percent || 0, fill: "#059669" },
            { name: "Delayed", value: json.order_to_invoice?.delay?.percent || 0, fill: "#DC2626"  },
          ],
          invoiceToDeliveryData: [
            { name: "On Time", value: json.invoice_to_delivery?.on_time?.percent || 0, fill: "#059669" },
            { name: "Delayed", value: json.invoice_to_delivery?.delay?.percent || 0, fill: "#DC2626" },
          ],
          orderToDeliveryData: [
            { name: "On Time", value: json.order_to_delivery?.on_time?.percent || 0, fill: "#059669" },
            { name: "Delayed", value: json.order_to_delivery?.delay?.percent || 0, fill: "#DC2626" },
          ],

          // Top Companies
          topOnTimeCompanies: (json.top_companies || []).map((c: any) => ({
            name: c.company_name,
            value: num(c.total),
          })),

          // Delay Reasons
          delayReasons: (json.delay_reasons || []).map((d: any) => ({
            name: d.delay_reason,
            value: num(d.total),
          })),

          // Delay Days
          consignmentDelayData: (json.delay_days || []).map((d: any) => ({
            range: d.delay_days === null ? "Unknown" : String(d.delay_days),
            count: num(d.total),
          })),

          // State Wise
          stateWiseHandling: (json.state_boxes || []).map((s: any) => ({
            state: s.state,
            cases: num(s.total),
          })),

          // Transporter Volume
          transporterVolume: (json.transport_volume || []).map((t: any) => ({
            name: t.transporter_name,
            volume: num(t.total),
          })),

          // Company Cases
          companyQuantityData: (json.company_cases || []).map((c: any) => ({
            name: c.company_name,
            cases: num(c.total),
          })),

          // POD Pending (fallback since API doesn't give warehouse-wise)
          pendingPodByWarehouse: [
            {
              warehouse: "All Warehouses",
              pending: num(json.pod_status?.pending),
            },
          ],

          // POD Status
          podStatusData: [
            { name: "Received", value: num(json.pod_status?.received) || 0 },
            { name: "Pending", value: num(json.pod_status?.pending) || 0 },
            { name: "Transit", value: num(json.pod_status?.transit) || 0 },
          ],
        }

        setData(transformed)
      } catch (err: any) {
        setError(err.message || "Something went wrong")
      } finally {
        setLoading(false)
      }
    }

    fetchDashboard()
  }, [filters])

  // Loading UI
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

  // Error UI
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

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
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
          <ProgressBarChart title="Top On-Time Companies" data={data.topOnTimeCompanies} />
          <DelayReasonsCard title="Delay Reasons Breakdown" data={data.delayReasons} />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <BarChartCard
            title="Consignment Delay Breakdown (Days)"
            data={data.consignmentDelayData.map((d: any) => ({
              name: d.range,
              value: d.count,
            }))}
            dataKey="value"
            color="var(--color-chart-5)"
          />
          <BarChartCard
            title="State Wise Box Handling"
            data={data.stateWiseHandling.map((d: any) => ({
              name: d.state,
              value: d.cases,
            }))}
            dataKey="value"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <BarChartCard
            title="Transporter Handling Volume"
            data={data.transporterVolume.map((d: any) => ({
              name: d.name.split(" ")[0],
              value: d.volume,
            }))}
            dataKey="value"
            horizontal
            color="var(--color-chart-1)"
          />
          <BarChartCard
            title="Company Wise Quantity (Cases)"
            data={data.companyQuantityData.map((d: any) => ({
              name: d.name,
              value: d.cases,
            }))}
            dataKey="value"
          />
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <BarChartCard
            title="Pending POD by Warehouse"
            data={data.pendingPodByWarehouse.map((d: any) => ({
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