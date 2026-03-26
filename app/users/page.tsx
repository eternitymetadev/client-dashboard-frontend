"use client"

import { useEffect, useState } from "react"
// import axios from "axios"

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

import { UserPlus, Shield, Building2, Warehouse, Search } from "lucide-react"

type UserRole = string

interface User {
  id: string
  name: string
  email: string
  role: UserRole
  warehouse: string | null
  status: "Active" | "Inactive"
  lastLogin: string
}

function RoleBadge({ role }: { role: UserRole }) {
  const config: any = {
    Admin: {
      icon: Shield,
      className: "bg-primary/10 text-primary border-primary/30",
    },
    "HO User": {
      icon: Building2,
      className: "bg-accent/10 text-accent border-accent/30",
    },
    "Warehouse User": {
      icon: Warehouse,
      className: "bg-success/10 text-success border-success/30",
    },
  }

  const roleConfig = config[role] || config["HO User"]
  const { icon: Icon, className } = roleConfig

  return (
    <Badge variant="outline" className={className}>
      <Icon className="mr-1 h-3 w-3" />
      {role}
    </Badge>
  )
}

export default function UsersPage() {
  const [users, setUsers] = useState<User[]>([])
  const [roles, setRoles] = useState<string[]>([])
  const [warehouses, setWarehouses] = useState<string[]>([])

  const [searchQuery, setSearchQuery] = useState("")
  const [roleFilter, setRoleFilter] = useState("all")
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  useEffect(() => {
    fetchUsers()
  }, [])

  const fetchUsers = async () => {
    try {
      // const res = await axios.get("/api/users") // update API URL if needed 
      const res = await fetch("http://localhost:8000/api/users", {
        method: "GET",
        headers: {
          Accept: "application/json"
        }
      }) // update API URL if needed fetch("http://localhost:8000/api/upload-shipments", {

      const apiData = await res.json() 

      // ✅ Correct paths
      const usersArray = apiData.users?.data || []

      const rolesMap = apiData.all_roles || {}
      const locationsMap = apiData.all_locations || {}

      // ✅ Format users
      const formattedUsers = usersArray.map((u: any) => ({
        id: u.id,
        name: u.name,
        email: u.email,
        // role: u.role?.name || "User",
        role: rolesMap[u.role_id] || "User", // Map role ID to name
        warehouse: locationsMap[u.location_id] || null,

        status: u.status || "Active",
        lastLogin: u.last_login || "-",
      }))

      setUsers(formattedUsers)

      // ✅ Roles dropdown
      const rolesArray = Object.values(rolesMap) as string[]
      setRoles(rolesArray)

      // ✅ Locations dropdown
      const locationsArray = Object.values(locationsMap) as string[]
      setWarehouses(locationsArray)
        
    } catch (error) {
      console.error("Error fetching users:", error)
    }
  }

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase())

    const matchesRole = roleFilter === "all" || user.role === roleFilter

    return matchesSearch && matchesRole
  })

  const stats = {
    total: users.length,
    admins: users.filter((u) => u.role === "Admin").length,
    hoUsers: users.filter((u) => u.role === "HO User").length,
    warehouseUsers: users.filter((u) => u.role === "Warehouse User").length,
  }

  return (
    <DashboardLayout
      title="User Management"
      description="Manage users and role-based access"
      breadcrumb="Users"
    >
      <div className="space-y-6">

        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 md:grid-cols-4">
          <Card><CardContent className="p-5">
            <p className="text-2xl font-bold">{stats.total}</p>
            <p className="text-sm text-muted-foreground">Total Users</p>
          </CardContent></Card>

          <Card><CardContent className="p-5">
            <p className="text-2xl font-bold text-primary">{stats.admins}</p>
            <p className="text-sm text-muted-foreground">Admins</p>
          </CardContent></Card>

          <Card><CardContent className="p-5">
            <p className="text-2xl font-bold text-accent">{stats.hoUsers}</p>
            <p className="text-sm text-muted-foreground">HO Users</p>
          </CardContent></Card>

          <Card><CardContent className="p-5">
            <p className="text-2xl font-bold text-success">{stats.warehouseUsers}</p>
            <p className="text-sm text-muted-foreground">Warehouse Users</p>
          </CardContent></Card>
        </div>

        {/* Table */}
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>User Accounts</CardTitle>

            <div className="flex gap-4">

              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search users..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="h-9 w-64 pl-9 pr-4 border rounded-lg"
                />
              </div>

              {/* Role Filter */}
              <Select value={roleFilter} onValueChange={setRoleFilter}>
                <SelectTrigger className="w-[160px]">
                  <SelectValue placeholder="Filter by role" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  {roles.map((role) => (
                    <SelectItem key={role} value={role}>
                      {role}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>

              {/* Add User */}
              <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                <DialogTrigger asChild>
                  <Button>
                    <UserPlus className="h-4 w-4 mr-1" />
                    Add User
                  </Button>
                </DialogTrigger>

                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add New User</DialogTitle>
                    <DialogDescription>
                      Create a new user account
                    </DialogDescription>
                  </DialogHeader>

                  <div className="space-y-4">

                    <input placeholder="Full Name" className="w-full border p-2 rounded" />
                    <input placeholder="Email" className="w-full border p-2 rounded" />

                    {/* Role */}
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select role" />
                      </SelectTrigger>
                      <SelectContent>
                        {roles.map((role) => (
                          <SelectItem key={role} value={role}>
                            {role}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>

                    {/* Warehouse */}
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select warehouse" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="none">None</SelectItem>
                        {warehouses.map((wh) => (
                          <SelectItem key={wh} value={wh}>
                            {wh}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <DialogFooter>
                    <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                    <Button onClick={() => setIsDialogOpen(false)}>Create</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>

            </div>
          </CardHeader>

          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Name</TableHead>
                  <TableHead>Email</TableHead>
                  <TableHead>Role</TableHead>
                  <TableHead>Warehouse</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Login</TableHead>
                </TableRow>
              </TableHeader>

              <TableBody>
                {filteredUsers.map((user) => (
                  <TableRow key={user.id}>
                    <TableCell>{user.name}</TableCell>
                    <TableCell>{user.email}</TableCell>

                    <TableCell>
                      <RoleBadge role={user.role} />
                    </TableCell>

                    <TableCell>
                      {user.warehouse || "-"}
                    </TableCell>

                    <TableCell>
                      <Badge>
                        {user.status}
                      </Badge>
                    </TableCell>

                    <TableCell>{user.lastLogin}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}