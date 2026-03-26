"use client"

import { useState } from "react"
import { DashboardLayout } from "@/components/dashboard/dashboard-layout"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Upload, FileSpreadsheet, CheckCircle2, AlertCircle, Loader2 } from "lucide-react"
import { serverUrl } from "@/lib/constents"
import axios from "axios"

type UploadState = "idle" | "uploading" | "validating" | "success" | "error"

export default function UploadPage() {
  const [uploadState, setUploadState] = useState<UploadState>("idle")
  const [fileName, setFileName] = useState("")
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0])
    }
  }

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFile(e.target.files[0])
    }
  }

  // const handleFile = (file: File) => {
  //   setFileName(file.name)
  //   setUploadState("uploading")

  //   setTimeout(() => {
  //     setUploadState("validating")
  //     setTimeout(() => {
  //       setUploadState("success")
  //     }, 1500)
  //   }, 2000)
  // }


const handleFile = async (file: File) => {
  if (!file.name.match(/\.(xlsx|xls)$/)) {
    alert("Only Excel files allowed")
    return
  }

  setFileName(file.name)
  setUploadState("uploading")

  const formData = new FormData()
  formData.append("file", file)

  try {
    const token = localStorage.getItem("token");
    const response = await axios.post(
      `${serverUrl}/api/upload-shipments`,
      formData,
      {
        headers: {
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        withCredentials: false, // optional depending on your setup
      }
    )

    const data = response.data

    if (data.status) {
      setUploadState("validating")

      setTimeout(() => {
        setUploadState("success")
      }, 1000)
    } else {
      setUploadState("error")
    }

  } catch (error: any) {
    if (error.response) {
      console.error("Server Error:", error.response.data)
    } else {
      console.error("Upload error:", error.message)
    }
    setUploadState("error")
  }
}

  const resetUpload = () => {
    setUploadState("idle")
    setFileName("")
  }

  return (
    <DashboardLayout
      title="Upload Data"
      description="Upload Excel master data for processing"
      breadcrumb="Upload Data"
    >
      <div className="mx-auto max-w-3xl space-y-6">
        <Card className="border-border/50 bg-card">
          <CardHeader>
            <CardTitle className="text-lg font-semibold">Upload Excel File</CardTitle>
            <CardDescription>
              Upload your logistics master data in Excel format. Supported formats: .xlsx, .xls
            </CardDescription>
          </CardHeader>
          <CardContent>
            {uploadState === "idle" && (
              <div
                className={`flex min-h-[250px] cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed transition-colors ${
                  dragActive
                    ? "border-primary bg-primary/5"
                    : "border-border bg-muted/30 hover:bg-muted/50"
                }`}
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                onClick={() => document.getElementById("file-input")?.click()}
              >
                <input
                  id="file-input"
                  type="file"
                  accept=".xlsx,.xls"
                  className="hidden"
                  onChange={handleFileInput}
                />
                <div className="rounded-full bg-primary/10 p-4">
                  <Upload className="h-8 w-8 text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-medium text-card-foreground">
                  Drag and drop your file here
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">or click to browse from your computer</p>
                <p className="mt-4 text-xs text-muted-foreground">Maximum file size: 50MB</p>
              </div>
            )}

            {(uploadState === "uploading" || uploadState === "validating") && (
              <div className="flex min-h-[250px] flex-col items-center justify-center rounded-lg border border-border bg-muted/30">
                <div className="rounded-full bg-primary/10 p-4">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
                <h3 className="mt-4 text-lg font-medium text-card-foreground">
                  {uploadState === "uploading" ? "Uploading file..." : "Validating data..."}
                </h3>
                <p className="mt-1 text-sm text-muted-foreground">{fileName}</p>
                <div className="mt-4 h-2 w-64 overflow-hidden rounded-full bg-muted">
                  <div
                    className="h-full bg-primary transition-all duration-500"
                    style={{ width: uploadState === "uploading" ? "50%" : "80%" }}
                  />
                </div>
              </div>
            )}

            {uploadState === "success" && (
              <div className="flex min-h-[250px] flex-col items-center justify-center rounded-lg border border-success/30 bg-success/5">
                <div className="rounded-full bg-success/10 p-4">
                  <CheckCircle2 className="h-8 w-8 text-success" />
                </div>
                <h3 className="mt-4 text-lg font-medium text-card-foreground">Upload Successful!</h3>
                <p className="mt-1 text-sm text-muted-foreground">{fileName} has been processed</p>
                <div className="mt-6 flex gap-3">
                  <Button variant="outline" onClick={resetUpload}>Upload Another File</Button>
                  <Button>View Processed Data</Button>
                </div>
              </div>
            )}

            {uploadState === "error" && (
              <div className="flex min-h-[250px] flex-col items-center justify-center rounded-lg border border-destructive/30 bg-destructive/5">
                <div className="rounded-full bg-destructive/10 p-4">
                  <AlertCircle className="h-8 w-8 text-destructive" />
                </div>
                <h3 className="mt-4 text-lg font-medium text-card-foreground">Upload Failed</h3>
                <p className="mt-1 text-sm text-muted-foreground">There was an error processing your file</p>
                <Button variant="outline" className="mt-6" onClick={resetUpload}>Try Again</Button>
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="border-border/50 bg-card">
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg font-semibold">
              <FileSpreadsheet className="h-5 w-5 text-primary" />
              File Requirements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3 text-sm">
              <p className="text-muted-foreground">Your Excel file must contain the following required columns:</p>
              <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
                {[
                  "Company Name",
                  "Warehouse",
                  "Order Date",
                  "Invoice Number",
                  "Invoice Date",
                  "Bill-To Party",
                  "City",
                  "State",
                  "Material Code",
                  "Product Name",
                  "Qty Case",
                  "Dispatch Date",
                  "LR NO",
                  "Transporter",
                  "Expected Delivery Date",
                ].map((col) => (
                  <div
                    key={col}
                    className="flex items-center gap-2 rounded-md bg-muted/50 px-3 py-2"
                  >
                    <div className="h-1.5 w-1.5 rounded-full bg-primary" />
                    <span className="text-card-foreground">{col}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
