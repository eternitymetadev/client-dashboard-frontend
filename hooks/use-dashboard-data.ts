"use client"

import { useState, useEffect } from 'react'
import type { FilterState } from "@/components/dashboard/filters"

interface ApiResponse {
  cards: {
    warehouses: number
    clients: number
    customers: number
    cases: string
    weight: string
    invoices: number
    lr_count: number
  }
  order_invoice: {
    on_time: number
    delayed: number
  }
  invoice_delivery: {
    on_time: number
    delayed: number
  }
  order_delivery: {
    on_time: number
    delayed: number
  }
  top_companies: Array<{ company_name: string; total: number }>
  delay_reasons: Array<{ delay_reason: string; total: number }>
  delay_days: Array<{ delay_days: null | number; total: number }>
  state_boxes: Array<{ state: string; total: string }>
  transport_volume: Array<{ transporter_name: string; total: number }>
  company_cases: Array<{ company_name: string; total: string }>
  pod_status: {
    received: number
    pending: number
    transit: number
  }
}

interface TransformedData {
  kpiData: {
    warehouseCount: number
    clientCount: number
    customerCount: number
    qtyCaseTotal: number
    qtyKlMtTotal: number
    invoiceCount: number
    lrCount: number
  }
  orderToInvoiceData: Array<{ name: string; value: number; fill: string }>
  invoiceToDeliveryData: Array<{ name: string; value: number; fill: string }>
  orderToDeliveryData: Array<{ name: string; value: number; fill: string }>
  topOnTimeCompanies: Array<{ name: string; percentage: number }>
  delayReasons: Array<{ reason: string; count: number; percentage: number }>
  consignmentDelayData: Array<{ range: string; count: number }>
  stateWiseHandling: Array<{ state: string; cases: number }>
  transporterVolume: Array<{ name: string; volume: number }>
  companyQuantityData: Array<{ name: string; cases: number }>
  podStatusData: Array<{ name: string; value: number; fill: string }>
  pendingPodByWarehouse: Array<{ warehouse: string; pending: number }>
}

const mockApiResponse: ApiResponse = {
  "cards": {
    "warehouses": 18,
    "clients": 2243,
    "customers": 2243,
    "cases": "38852",
    "weight": "863128.98",
    "invoices": 2249,
    "lr_count": 2241
  },
  "order_invoice": {
    "on_time": 1977,
    "delayed": 272
  },
  "invoice_delivery": {
    "on_time": 1867,
    "delayed": 199
  },
  "order_delivery": {
    "on_time": 98,
    "delayed": 2005
  },
  "top_companies": [
    {
      "company_name": "Corteva Seeds",
      "total": 648
    }
  ],
  "delay_reasons": [
    {
      "delay_reason": "1-2 major station where vehicle unload/load",
      "total": 6
    }
  ],
  "delay_days": [
    {
      "delay_days": null,
      "total": 183
    }
  ],
  "state_boxes": [
    {
      "state": "Delhi",
      "total": "7413"
    }
  ],
  "transport_volume": [
    {
      "transporter_name": "AGARWAL TRANSPORT COMPANY",
      "total": 2
    }
  ],
  "company_cases": [
    {
      "company_name": "ADVANTA",
      "total": "4518"
    }
  ],
  "pod_status": {
    "received": 0,
    "pending": 0,
    "transit": 0
  }
}

export function useDashboardData(filters: FilterState) {
  const [data, setData] = useState<TransformedData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    const fetchData = async () => {
      try {
        const params = new URLSearchParams()
        if (filters.company !== "all") params.set("company", filters.company)
        if (filters.warehouse !== "all") params.set("warehouse", filters.warehouse)
        if (filters.takenCare !== "All") params.set("takenCare", filters.takenCare)
        if (filters.dateRange !== "30d") params.set("dateRange", filters.dateRange)

        const response = await fetch(`/api/dashboard?${params.toString()}`)
        const apiData: ApiResponse = await response.json()

        const dateFactor = (() => {
          switch (filters.dateRange) {
            case "7d":
              return 0.2
            case "90d":
              return 3
            case "1y":
              return 12
            default:
              return 1
          }
        })()

        const adjustByTakenCare = (value: number) => {
          if (filters.takenCare === "Yes") return Math.round(value * 1.1)
          if (filters.takenCare === "No") return Math.round(value * 0.9)
          return value
        }

        const onTimeOrder = adjustByTakenCare(apiData.order_invoice.on_time)
        const delayedOrder = adjustByTakenCare(apiData.order_invoice.delayed)

        const onTimeInvoice = adjustByTakenCare(apiData.invoice_delivery.on_time)
        const delayedInvoice = adjustByTakenCare(apiData.invoice_delivery.delayed)

        const onTimeDelivery = adjustByTakenCare(apiData.order_delivery.on_time)
        const delayedDelivery = adjustByTakenCare(apiData.order_delivery.delayed)

        const filteredTopCompanies =
          filters.company === "all"
            ? apiData.top_companies
            : apiData.top_companies.filter((c) => c.company_name === filters.company)

        const filteredCompanyCases =
          filters.company === "all"
            ? apiData.company_cases
            : apiData.company_cases.filter((c) => c.company_name === filters.company)

        const transformedData = {
          kpiData: {
            warehouseCount: apiData.cards.warehouses,
            clientCount: apiData.cards.clients,
            customerCount: apiData.cards.customers,
            qtyCaseTotal: Math.round(parseInt(apiData.cards.cases) * dateFactor),
            qtyKlMtTotal: parseFloat(apiData.cards.weight) / 1000,
            // qtyCaseTotal: Math.round(parseInt(apiData.cards.cases) * dateFactor),
            // qtyKlMtTotal: parseFloat(apiData.cards.weight) * dateFactor,
            invoiceCount: Math.round(apiData.cards.invoices * dateFactor),
            lrCount: Math.round(apiData.cards.lr_count * dateFactor),
          },
          orderToInvoiceData: [
            { name: "On Time", value: onTimeOrder, fill: "var(--color-chart-2)" },
            { name: "Delayed", value: delayedOrder, fill: "var(--color-chart-5)" },
          ],
          invoiceToDeliveryData: [
            { name: "On Time", value: onTimeInvoice, fill: "var(--color-chart-2)" },
            { name: "Delayed", value: delayedInvoice, fill: "var(--color-chart-5)" },
          ],
          orderToDeliveryData: [
            { name: "On Time", value: onTimeDelivery, fill: "var(--color-chart-2)" },
            { name: "Delayed", value: delayedDelivery, fill: "var(--color-chart-5)" },
          ],
          topOnTimeCompanies: filteredTopCompanies.map((company) => ({
            name: company.company_name,
            percentage: Math.round((company.total / (onTimeOrder + delayedOrder)) * 100),
          })),
          delayReasons: apiData.delay_reasons.map((reason) => ({
            reason: reason.delay_reason,
            count: reason.total,
            percentage: Math.round(
              (reason.total / apiData.delay_reasons.reduce((sum, r) => sum + r.total, 0)) * 100
            ),
          })),
          consignmentDelayData: apiData.delay_days.map((delay) => ({
            range: delay.delay_days === null ? "0-1 Days" : `${delay.delay_days}-${delay.delay_days + 1} Days`,
            count: delay.total,
          })),
          stateWiseHandling: apiData.state_boxes.map((state) => ({
            state: state.state,
            cases: parseInt(state.total),
          })),
          transporterVolume: apiData.transport_volume.map((transporter) => ({
            name: transporter.transporter_name,
            volume: transporter.total,
          })),
          companyQuantityData: filteredCompanyCases.map((company) => ({
            name: company.company_name,
            cases: parseInt(company.total),
          })),
          podStatusData: [
            { name: "Received", value: apiData.pod_status.received, fill: "var(--color-chart-2)" },
            { name: "Pending", value: apiData.pod_status.pending, fill: "var(--color-chart-3)" },
            { name: "In Transit", value: apiData.pod_status.transit, fill: "var(--color-chart-1)" },
          ],
          pendingPodByWarehouse:
            filters.warehouse === "all"
              ? []
              : [{ warehouse: filters.warehouse, pending: Math.round(10 * dateFactor) }],
        }

        setData(transformedData)
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch data')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [filters])

  return { data, loading, error }
}