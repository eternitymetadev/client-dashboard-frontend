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
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Search, Upload, FileCheck, AlertCircle, Clock, CheckCircle2 } from "lucide-react"
import { shipments, type Shipment } from "@/lib/mock-data"

function PodStatusBadge({ status }: { status: Shipment["podStatus"] }) {
  const config = {
    Received: {
      icon: CheckCircle2,
      className: "bg-success/10 text-success border-success/30",
    },
    Pending: {
      icon: Clock,
      className: "bg-warning/10 text-warning border-warning/30",
    },
    "Not Available": {
      icon: AlertCircle,
      className: "bg-muted text-muted-foreground border-border",
    },
  }

  const { icon: Icon, className } = config[status]

  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {status}
    </Badge>
  )
}

export default function PodPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [selectedShipment, setSelectedShipment] = useState<Shipment | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const filteredShipments = shipments.filter((shipment) => {
    const matchesSearch =
      shipment.invoiceNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      shipment.companyName.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesStatus =
      statusFilter === "all" || shipment.podStatus === statusFilter

    return matchesSearch && matchesStatus
  })

  const stats = {
    received: shipments.filter((s) => s.podStatus === "Received").length,
    pending: shipments.filter((s) => s.podStatus === "Pending").length,
    notAvailable: shipments.filter((s) => s.podStatus === "Not Available").length,
  }

  const handleUpdatePod = () => {
    setIsDialogOpen(false)
    setSelectedShipment(null)
  }

  return (
    <DashboardLayout
      title="POD Management"
      description="Manage proof of delivery documents and status"
      breadcrumb="POD Management"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card className="border-border/50 bg-card">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-lg bg-success/10 p-3">
                <FileCheck className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{stats.received}</p>
                <p className="text-sm text-muted-foreground">POD Received</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/50 bg-card">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-lg bg-warning/10 p-3">
                <Clock className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{stats.pending}</p>
                <p className="text-sm text-muted-foreground">POD Pending</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/50 bg-card">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-lg bg-muted p-3">
                <AlertCircle className="h-6 w-6 text-muted-foreground" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{stats.notAvailable}</p>
                <p className="text-sm text-muted-foreground">Not Available</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-border/50 bg-card">
          <CardHeader className="flex flex-row items-center justify-between pb-4">
            <CardTitle className="text-lg font-semibold">POD Records</CardTitle>
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
                <input
                  type="text"
                  placeholder="Search by invoice or company..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 w-72 rounded-lg border border-input bg-background pl-9 pr-4 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="h-9 w-[160px]">
                  <SelectValue placeholder="Filter by status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="Received">Received</SelectItem>
                  <SelectItem value="Pending">Pending</SelectItem>
                  <SelectItem value="Not Available">Not Available</SelectItem>
                </SelectContent>
              </Select>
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
                    <TableHead className="font-semibold">Delivery Date</TableHead>
                    <TableHead className="font-semibold">LR No</TableHead>
                    <TableHead className="font-semibold">POD Status</TableHead>
                    <TableHead className="font-semibold text-right">Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredShipments.map((shipment) => (
                    <TableRow key={shipment.id} className="hover:bg-muted/30">
                      <TableCell className="font-medium">{shipment.invoiceNumber}</TableCell>
                      <TableCell>{shipment.companyName}</TableCell>
                      <TableCell>{shipment.warehouse}</TableCell>
                      <TableCell>{shipment.deliveryDate || "Not delivered"}</TableCell>
                      <TableCell>{shipment.lrNo}</TableCell>
                      <TableCell>
                        <PodStatusBadge status={shipment.podStatus} />
                      </TableCell>
                      <TableCell className="text-right">
                        <Dialog open={isDialogOpen && selectedShipment?.id === shipment.id} onOpenChange={setIsDialogOpen}>
                          <DialogTrigger asChild>
                            <Button
                              variant="outline"
                              size="sm"
                              className="gap-2"
                              onClick={() => setSelectedShipment(shipment)}
                            >
                              <Upload className="h-3 w-3" />
                              Update POD
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Update POD Status</DialogTitle>
                              <DialogDescription>
                                Update the Proof of Delivery status for invoice {selectedShipment?.invoiceNumber}
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <div className="space-y-2">
                                <label className="text-sm font-medium">POD Status</label>
                                <Select defaultValue={selectedShipment?.podStatus}>
                                  <SelectTrigger>
                                    <SelectValue placeholder="Select status" />
                                  </SelectTrigger>
                                  <SelectContent>
                                    <SelectItem value="Received">Received</SelectItem>
                                    <SelectItem value="Pending">Pending</SelectItem>
                                    <SelectItem value="Not Available">Not Available</SelectItem>
                                  </SelectContent>
                                </Select>
                              </div>
                              <div className="space-y-2">
                                <label className="text-sm font-medium">Upload POD Document</label>
                                <div className="flex h-32 cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed border-border bg-muted/30 transition-colors hover:bg-muted/50">
                                  <Upload className="mb-2 h-8 w-8 text-muted-foreground" />
                                  <p className="text-sm text-muted-foreground">Click or drag to upload</p>
                                  <p className="text-xs text-muted-foreground">PDF, PNG, JPG up to 10MB</p>
                                </div>
                              </div>
                            </div>
                            <DialogFooter>
                              <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                              <Button onClick={handleUpdatePod}>Save Changes</Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
