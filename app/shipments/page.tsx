"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, Download, ChevronLeft, ChevronRight } from "lucide-react"
import { shipments, type Shipment } from "@/lib/mock-data"

function StatusBadge({ status }: { status: Shipment["consignmentStatus"] }) {
  const variants: Record<
    Shipment["consignmentStatus"],
    "default" | "secondary" | "destructive" | "outline"
  > = {
    Delivered: "default",
    "In Transit": "secondary",
    "Out for Delivery": "outline",
    Pending: "destructive",
  }

  const colors: Record<Shipment["consignmentStatus"], string> = {
    Delivered: "bg-success text-success-foreground",
    "In Transit": "bg-primary text-primary-foreground",
    "Out for Delivery": "bg-warning text-warning-foreground",
    Pending: "bg-muted text-muted-foreground",
  }

  return (
    <Badge className={colors[status]} variant={variants[status]}>
      {status}
    </Badge>
  )
}

function DelayBadge({ flag }: { flag: Shipment["delayFlag"] }) {
  return (
    <Badge
      variant={flag === "On Time" ? "outline" : "destructive"}
      className={
        flag === "On Time"
          ? "border-success/50 bg-success/10 text-success"
          : "bg-destructive/10 text-destructive"
      }
    >
      {flag}
    </Badge>
  )
}

export default function ShipmentsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [currentPage, setCurrentPage] = useState(1)
  const itemsPerPage = 10

  const filteredShipments = shipments.filter((shipment) => {
    const matchesSearch =
      shipment.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shipment.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shipment.lrNo.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus =
      statusFilter === "all" || shipment.consignmentStatus === statusFilter

    return matchesSearch && matchesStatus
  })

  const totalPages = Math.ceil(filteredShipments.length / itemsPerPage)
  const paginatedShipments = filteredShipments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  )

  return (
    <DashboardLayout
      title="Shipments"
      description="View and manage all shipment records"
      breadcrumb="Shipments"
    >
      <Card className="border-border/50 bg-card">
        <CardHeader className="flex flex-row items-center justify-between pb-4">
          <CardTitle className="text-lg font-semibold">
            Shipment Records
          </CardTitle>
          <div className="flex items-center gap-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                placeholder="Search by invoice, company, or LR..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-9 w-80 rounded-lg border border-input bg-background pl-9 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="h-9 w-[160px]">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Delivered">Delivered</SelectItem>
                <SelectItem value="In Transit">In Transit</SelectItem>
                <SelectItem value="Out for Delivery">Out for Delivery</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="outline" size="sm" className="gap-2">
              <Download className="h-4 w-4" />
              Export
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="rounded-lg border border-border">
            <Table>
              <TableHeader>
                <TableRow className="bg-muted/50">
                  <TableHead className="font-semibold">Invoice #</TableHead>
                  <TableHead className="font-semibold">Company</TableHead>
                  <TableHead className="font-semibold">Warehouse</TableHead>
                  <TableHead className="font-semibold">Transporter</TableHead>
                  <TableHead className="font-semibold">LR No</TableHead>
                  <TableHead className="font-semibold">Qty (Case)</TableHead>
                  <TableHead className="font-semibold">Status</TableHead>
                  <TableHead className="font-semibold">Delivery</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedShipments.map((shipment) => (
                  <TableRow key={shipment.id} className="hover:bg-muted/30">
                    <TableCell className="font-medium">
                      {shipment.invoiceNumber}
                    </TableCell>
                    <TableCell>{shipment.companyName}</TableCell>
                    <TableCell>{shipment.warehouse}</TableCell>
                    <TableCell>{shipment.transporter}</TableCell>
                    <TableCell>{shipment.lrNo}</TableCell>
                    <TableCell>{shipment.qtyCase.toLocaleString()}</TableCell>
                    <TableCell>
                      <StatusBadge status={shipment.consignmentStatus} />
                    </TableCell>
                    <TableCell>
                      <DelayBadge flag={shipment.delayFlag} />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          <div className="mt-4 flex items-center justify-between">
            <p className="text-sm text-muted-foreground">
              Showing {(currentPage - 1) * itemsPerPage + 1} to{" "}
              {Math.min(currentPage * itemsPerPage, filteredShipments.length)}{" "}
              of {filteredShipments.length} results
            </p>
            <div className="flex items-center gap-2">
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <span className="text-sm">
                Page {currentPage} of {totalPages}
              </span>
              <Button
                variant="outline"
                size="icon"
                className="h-8 w-8"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </DashboardLayout>
  )
}
