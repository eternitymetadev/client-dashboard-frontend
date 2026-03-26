"use client"

import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { FileSpreadsheet, User, Clock, CheckCircle2, AlertTriangle } from "lucide-react"
import { uploadHistory } from "@/lib/mock-data"

function StatusBadge({ status, errors }: { status: string; errors: number }) {
  if (errors > 0) {
    return (
      <Badge variant="outline" className="border-warning/30 bg-warning/10 text-warning">
        <AlertTriangle className="mr-1 h-3 w-3" />
        {status}
      </Badge>
    )
  }
  return (
    <Badge variant="outline" className="border-success/30 bg-success/10 text-success">
      <CheckCircle2 className="mr-1 h-3 w-3" />
      {status}
    </Badge>
  )
}

export default function HistoryPage() {
  const totalUploads = uploadHistory.length
  const totalRows = uploadHistory.reduce((sum, u) => sum + u.rowsProcessed, 0)
  const totalErrors = uploadHistory.reduce((sum, u) => sum + u.validationErrors, 0)

  return (
    <DashboardLayout
      title="Upload History"
      description="View all data upload logs and processing results"
      breadcrumb="Upload History"
    >
      <div className="space-y-6">
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <Card className="border-border/50 bg-card">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-lg bg-primary/10 p-3">
                <FileSpreadsheet className="h-6 w-6 text-primary" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{totalUploads}</p>
                <p className="text-sm text-muted-foreground">Total Uploads</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/50 bg-card">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-lg bg-success/10 p-3">
                <CheckCircle2 className="h-6 w-6 text-success" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{totalRows.toLocaleString()}</p>
                <p className="text-sm text-muted-foreground">Rows Processed</p>
              </div>
            </CardContent>
          </Card>
          <Card className="border-border/50 bg-card">
            <CardContent className="flex items-center gap-4 p-5">
              <div className="rounded-lg bg-warning/10 p-3">
                <AlertTriangle className="h-6 w-6 text-warning" />
              </div>
              <div>
                <p className="text-2xl font-bold text-card-foreground">{totalErrors}</p>
                <p className="text-sm text-muted-foreground">Validation Errors</p>
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="border-border/50 bg-card">
          <CardHeader className="pb-4">
            <CardTitle className="text-lg font-semibold">Recent Uploads</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="rounded-lg border border-border">
              <Table>
                <TableHeader>
                  <TableRow className="bg-muted/50">
                    <TableHead className="font-semibold">File Name</TableHead>
                    <TableHead className="font-semibold">Uploaded By</TableHead>
                    <TableHead className="font-semibold">Timestamp</TableHead>
                    <TableHead className="font-semibold">Rows Processed</TableHead>
                    <TableHead className="font-semibold">Errors</TableHead>
                    <TableHead className="font-semibold">Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {uploadHistory.map((upload) => (
                    <TableRow key={upload.id} className="hover:bg-muted/30">
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <FileSpreadsheet className="h-4 w-4 text-success" />
                          <span className="font-medium">{upload.fileName}</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <User className="h-4 w-4 text-muted-foreground" />
                          {upload.uploadedBy}
                        </div>
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          {upload.uploadTimestamp}
                        </div>
                      </TableCell>
                      <TableCell>
                        <span className="font-medium">{upload.rowsProcessed.toLocaleString()}</span>
                      </TableCell>
                      <TableCell>
                        <span className={upload.validationErrors > 0 ? "font-medium text-warning" : "text-muted-foreground"}>
                          {upload.validationErrors}
                        </span>
                      </TableCell>
                      <TableCell>
                        <StatusBadge status={upload.status} errors={upload.validationErrors} />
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
