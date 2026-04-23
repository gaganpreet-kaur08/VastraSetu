import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Link from "next/link"
import { Package, Handshake, Search, Filter } from "lucide-react"

export default function NGODashboard() {
  const inventoryItems = [
    { id: "I001", type: "Shirt", size: "M", category: "Men's Casual", quantity: 10, status: "Available" },
    { id: "I002", type: "Jeans", size: "L", category: "Women's Bottoms", quantity: 5, status: "Available" },
    { id: "I003", type: "Jacket", size: "S", category: "Kids Outerwear", quantity: 3, status: "Reserved" },
    { id: "I004", type: "Dress", size: "XL", category: "Women's Formal", quantity: 2, status: "Available" },
  ]

  const requestStatuses = [
    { id: "R001", items: "5 Shirts, 2 Jeans", status: "Pending Approval", date: "2025-07-29" },
    { id: "R002", items: "3 Jackets", status: "Approved", date: "2025-07-27" },
    { id: "R003", items: "10 Pairs of Shoes", status: "Shipped", date: "2025-07-25" },
  ]

  const getRequestStatusBadge = (status: string) => {
    switch (status) {
      case "Pending Approval":
        return <Badge variant="secondary">Pending Approval</Badge>
      case "Approved":
        return <Badge className="bg-green-500 hover:bg-green-600">Approved</Badge>
      case "Shipped":
        return <Badge className="bg-emerald-600 hover:bg-emerald-700">Shipped</Badge>
      default:
        return <Badge>{status}</Badge>
    }
  }

  return (
    <div className="space-y-6">
      <h1 className="text-3xl font-bold">NGO Dashboard</h1>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Available Inventory</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">200+</div>
            <p className="text-xs text-muted-foreground">{"Items ready for request"}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Requests</CardTitle>
            <Handshake className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">{"Awaiting approval"}</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Requests</CardTitle>
            <Handshake className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15</div>
            <p className="text-xs text-muted-foreground">{"Successfully fulfilled"}</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Current Inventory</CardTitle>
          <CardDescription>Browse available clothes and filter by criteria.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-col md:flex-row gap-4 mb-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search items..." className="pl-9" />
            </div>
            <Select>
              <SelectTrigger className="w-full md:w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="mens">Men's Wear</SelectItem>
                <SelectItem value="womens">Women's Wear</SelectItem>
                <SelectItem value="kids">Kids Wear</SelectItem>
                <SelectItem value="accessories">Accessories</SelectItem>
              </SelectContent>
            </Select>
            <Select>
              <SelectTrigger className="w-full md:w-[180px]">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Size" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Sizes</SelectItem>
                <SelectItem value="xs">XS</SelectItem>
                <SelectItem value="s">S</SelectItem>
                <SelectItem value="m">M</SelectItem>
                <SelectItem value="l">L</SelectItem>
                <SelectItem value="xl">XL</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead>
                <tr className="border-b">
                  <th className="p-2 font-semibold">Item ID</th>
                  <th className="p-2 font-semibold">Type</th>
                  <th className="p-2 font-semibold">Size</th>
                  <th className="p-2 font-semibold">Category</th>
                  <th className="p-2 font-semibold">Quantity</th>
                  <th className="p-2 font-semibold">Status</th>
                  <th className="p-2 font-semibold">Actions</th>
                </tr>
              </thead>
              <tbody>
                {inventoryItems.map((item) => (
                  <tr key={item.id} className="border-b last:border-b-0">
                    <td className="p-2">{item.id}</td>
                    <td className="p-2">{item.type}</td>
                    <td className="p-2">{item.size}</td>
                    <td className="p-2">{item.category}</td>
                    <td className="p-2">{item.quantity}</td>
                    <td className="p-2">
                      <Badge variant={item.status === "Available" ? "default" : "outline"}>{item.status}</Badge>
                    </td>
                    <td className="p-2">
                      <Button variant="outline" size="sm" disabled={item.status !== "Available"}>
                        Request
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>My Request Status</CardTitle>
          <CardDescription>Track the status of your cloth requests.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full min-w-[600px] text-left">
              <thead>
                <tr className="border-b">
                  <th className="p-2 font-semibold">Request ID</th>
                  <th className="p-2 font-semibold">Items</th>
                  <th className="p-2 font-semibold">Status</th>
                  <th className="p-2 font-semibold">Date</th>
                </tr>
              </thead>
              <tbody>
                {requestStatuses.map((request) => (
                  <tr key={request.id} className="border-b last:border-b-0">
                    <td className="p-2">{request.id}</td>
                    <td className="p-2">{request.items}</td>
                    <td className="p-2">{getRequestStatusBadge(request.status)}</td>
                    <td className="p-2">{request.date}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-center gap-4">
        <Button
          asChild
          className="bg-emerald-500 hover:bg-emerald-600 text-white px-8 py-4 text-lg font-semibold rounded-md shadow-lg"
        >
          <Link href="/ngo/inventory">Browse Inventory</Link>
        </Button>
        <Button
          asChild
          variant="outline"
          className="px-8 py-4 text-lg font-semibold rounded-md shadow-lg"
        >
          <Link href="/ngo/requests">View My Requests</Link>
        </Button>
      </div>
    </div>
  )
}
