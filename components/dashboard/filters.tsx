"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Calendar, Filter, RefreshCw } from "lucide-react"
import { companies, warehouses } from "@/lib/mock-data"

interface FiltersProps {
  filters?: FilterState
  onFilterChange?: (filters: FilterState) => void
}

export interface FilterState {
  company: string
  warehouse: string
  takenCare: string
  dateRange: string
}

const takenCareOptions = ["All", "Yes", "No", "Partial"]
const dateRanges = [
  { value: "7d", label: "Last 7 Days" },
  { value: "30d", label: "Last 30 Days" },
  { value: "90d", label: "Last 90 Days" },
  { value: "1y", label: "Last Year" },
  { value: "custom", label: "Custom Range" },
]

export function Filters({ filters: controlledFilters, onFilterChange }: FiltersProps) {
  const [filters, setFilters] = useState<FilterState>({
    company: "all",
    warehouse: "all",
    takenCare: "All",
    dateRange: "30d",
  })

  useEffect(() => {
    if (controlledFilters) {
      setFilters(controlledFilters)
    }
  }, [controlledFilters])

  const handleFilterChange = (key: keyof FilterState, value: string) => {
    const newFilters = { ...filters, [key]: value }
    setFilters(newFilters)
    onFilterChange?.(newFilters)
  }

  const handleReset = () => {
    const defaultFilters: FilterState = {
      company: "all",
      warehouse: "all",
      takenCare: "All",
      dateRange: "30d",
    }
    setFilters(defaultFilters)
    onFilterChange?.(defaultFilters)
  }

  return (
    <Card className="border-border/50 bg-card">
      <CardContent className="flex flex-wrap items-center gap-4 p-4">
        <div className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
          <Filter className="h-4 w-4" />
          Filters:
        </div>

        <Select
          value={filters.company}
          onValueChange={(value) => handleFilterChange("company", value)}
        >
          <SelectTrigger className="h-9 w-[180px]">
            <SelectValue placeholder="Company" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Companies</SelectItem>
            {companies.map((company) => (
              <SelectItem key={company} value={company}>
                {company}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.warehouse}
          onValueChange={(value) => handleFilterChange("warehouse", value)}
        >
          <SelectTrigger className="h-9 w-[180px]">
            <SelectValue placeholder="Warehouse" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Warehouses</SelectItem>
            {warehouses.map((warehouse) => (
              <SelectItem key={warehouse} value={warehouse}>
                {warehouse}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.takenCare}
          onValueChange={(value) => handleFilterChange("takenCare", value)}
        >
          <SelectTrigger className="h-9 w-[140px]">
            <SelectValue placeholder="Taken Care" />
          </SelectTrigger>
          <SelectContent>
            {takenCareOptions.map((option) => (
              <SelectItem key={option} value={option}>
                {option}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Select
          value={filters.dateRange}
          onValueChange={(value) => handleFilterChange("dateRange", value)}
        >
          <SelectTrigger className="h-9 w-[160px]">
            <Calendar className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Date Range" />
          </SelectTrigger>
          <SelectContent>
            {dateRanges.map((range) => (
              <SelectItem key={range.value} value={range.value}>
                {range.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>

        <Button
          variant="outline"
          size="sm"
          onClick={handleReset}
          className="ml-auto gap-2"
        >
          <RefreshCw className="h-4 w-4" />
          Reset
        </Button>
      </CardContent>
    </Card>
  )
}
