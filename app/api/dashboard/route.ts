import { NextResponse } from 'next/server'

export async function GET() {
  const data = {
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

  return NextResponse.json(data)
}