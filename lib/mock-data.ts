// Mock data for the logistics dashboard

export const kpiData = {
  warehouseCount: 12,
  clientCount: 45,
  customerCount: 1247,
  qtyCaseTotal: 125680,
  qtyKlMtTotal: 2456.8,
  invoiceCount: 8934,
  lrCount: 7821,
}

export const companies = [
  "Reliance Industries",
  "Tata Steel",
  "Hindustan Unilever",
  "Asian Paints",
  "Mahindra Logistics",
  "Godrej Consumer",
  "ITC Limited",
  "Dabur India",
]

export const warehouses = [
  "Mumbai Central",
  "Delhi NCR",
  "Chennai Hub",
  "Kolkata East",
  "Bangalore South",
  "Hyderabad Metro",
  "Pune West",
  "Ahmedabad",
  "Jaipur",
  "Lucknow",
  "Chandigarh",
  "Kochi",
]

export const transporters = [
  "BlueDart Express",
  "Delhivery",
  "Gati KWE",
  "TCI Express",
  "Safexpress",
  "VRL Logistics",
  "Rivigo",
  "Ecom Express",
]

export const orderToInvoiceData = [
  { name: "On Time", value: 78, fill: "var(--color-chart-2)" },
  { name: "Delayed", value: 22, fill: "var(--color-chart-5)" },
]

export const invoiceToDeliveryData = [
  { name: "On Time", value: 65, fill: "var(--color-chart-2)" },
  { name: "Delayed", value: 35, fill: "var(--color-chart-5)" },
]

export const orderToDeliveryData = [
  { name: "On Time", value: 58, fill: "var(--color-chart-2)" },
  { name: "Delayed", value: 42, fill: "var(--color-chart-5)" },
]

export const topOnTimeCompanies = [
  { name: "Hindustan Unilever", percentage: 94 },
  { name: "Asian Paints", percentage: 91 },
  { name: "ITC Limited", percentage: 89 },
  { name: "Godrej Consumer", percentage: 87 },
  { name: "Dabur India", percentage: 85 },
]

export const delayReasons = [
  { reason: "Vehicle Breakdown", count: 145, percentage: 28 },
  { reason: "Weather Conditions", count: 98, percentage: 19 },
  { reason: "Documentation Issues", count: 87, percentage: 17 },
  { reason: "Traffic Congestion", count: 76, percentage: 15 },
  { reason: "Loading/Unloading Delay", count: 54, percentage: 10 },
  { reason: "Other", count: 56, percentage: 11 },
]

export const consignmentDelayData = [
  { range: "0-1 Days", count: 234 },
  { range: "2-3 Days", count: 187 },
  { range: "4-5 Days", count: 98 },
  { range: "6-7 Days", count: 45 },
  { range: "7+ Days", count: 23 },
]

export const stateWiseHandling = [
  { state: "Maharashtra", cases: 28500 },
  { state: "Gujarat", cases: 22300 },
  { state: "Karnataka", cases: 18700 },
  { state: "Tamil Nadu", cases: 16400 },
  { state: "Delhi", cases: 14200 },
  { state: "Telangana", cases: 12800 },
  { state: "Rajasthan", cases: 9600 },
  { state: "Kerala", cases: 7500 },
]

export const transporterVolume = [
  { name: "BlueDart Express", volume: 1845 },
  { name: "Delhivery", volume: 1678 },
  { name: "Gati KWE", volume: 1432 },
  { name: "TCI Express", volume: 1256 },
  { name: "Safexpress", volume: 987 },
  { name: "VRL Logistics", volume: 756 },
]

export const companyQuantityData = [
  { name: "Reliance", cases: 32500 },
  { name: "Tata", cases: 28700 },
  { name: "HUL", cases: 24300 },
  { name: "Asian Paints", cases: 19800 },
  { name: "ITC", cases: 16500 },
  { name: "Godrej", cases: 12400 },
]

export const pendingPodByWarehouse = [
  { warehouse: "Mumbai", pending: 145 },
  { warehouse: "Delhi", pending: 123 },
  { warehouse: "Chennai", pending: 98 },
  { warehouse: "Kolkata", pending: 87 },
  { warehouse: "Bangalore", pending: 76 },
  { warehouse: "Hyderabad", pending: 54 },
]

export const podStatusData = [
  { name: "Received", value: 67, fill: "var(--color-chart-2)" },
  { name: "Pending", value: 23, fill: "var(--color-chart-3)" },
  { name: "In Transit", value: 10, fill: "var(--color-chart-1)" },
]

export type Shipment = {
  id: string
  invoiceNumber: string
  companyName: string
  warehouse: string
  orderDate: string
  invoiceDate: string
  dispatchDate: string
  deliveryDate: string | null
  expectedDeliveryDate: string
  billToParty: string
  city: string
  state: string
  materialCode: string
  productName: string
  qtyCase: number
  qtyKg: number
  transporter: string
  lrNo: string
  ewbNo: string
  consignmentStatus: "In Transit" | "Delivered" | "Out for Delivery" | "Pending"
  podStatus: "Received" | "Pending" | "Not Available"
  delayFlag: "On Time" | "Delayed"
  delayReason: string | null
}

export const shipments: Shipment[] = [
  {
    id: "SHP001",
    invoiceNumber: "INV-2024-001234",
    companyName: "Hindustan Unilever",
    warehouse: "Mumbai Central",
    orderDate: "2024-01-15",
    invoiceDate: "2024-01-16",
    dispatchDate: "2024-01-17",
    deliveryDate: "2024-01-20",
    expectedDeliveryDate: "2024-01-21",
    billToParty: "Metro Mart",
    city: "Pune",
    state: "Maharashtra",
    materialCode: "MAT-5001",
    productName: "Surf Excel Detergent",
    qtyCase: 250,
    qtyKg: 1250,
    transporter: "BlueDart Express",
    lrNo: "LR-78945",
    ewbNo: "EWB-123456789",
    consignmentStatus: "Delivered",
    podStatus: "Received",
    delayFlag: "On Time",
    delayReason: null,
  },
  {
    id: "SHP002",
    invoiceNumber: "INV-2024-001235",
    companyName: "Asian Paints",
    warehouse: "Delhi NCR",
    orderDate: "2024-01-16",
    invoiceDate: "2024-01-17",
    dispatchDate: "2024-01-18",
    deliveryDate: null,
    expectedDeliveryDate: "2024-01-22",
    billToParty: "Color World",
    city: "Gurgaon",
    state: "Haryana",
    materialCode: "MAT-3002",
    productName: "Royale Matt Finish",
    qtyCase: 180,
    qtyKg: 900,
    transporter: "Delhivery",
    lrNo: "LR-78946",
    ewbNo: "EWB-123456790",
    consignmentStatus: "In Transit",
    podStatus: "Pending",
    delayFlag: "Delayed",
    delayReason: "Traffic Congestion",
  },
  {
    id: "SHP003",
    invoiceNumber: "INV-2024-001236",
    companyName: "ITC Limited",
    warehouse: "Chennai Hub",
    orderDate: "2024-01-17",
    invoiceDate: "2024-01-18",
    dispatchDate: "2024-01-19",
    deliveryDate: "2024-01-23",
    expectedDeliveryDate: "2024-01-22",
    billToParty: "Food Bazaar",
    city: "Coimbatore",
    state: "Tamil Nadu",
    materialCode: "MAT-7003",
    productName: "Aashirvaad Atta",
    qtyCase: 500,
    qtyKg: 5000,
    transporter: "Gati KWE",
    lrNo: "LR-78947",
    ewbNo: "EWB-123456791",
    consignmentStatus: "Delivered",
    podStatus: "Received",
    delayFlag: "Delayed",
    delayReason: "Weather Conditions",
  },
  {
    id: "SHP004",
    invoiceNumber: "INV-2024-001237",
    companyName: "Godrej Consumer",
    warehouse: "Bangalore South",
    orderDate: "2024-01-18",
    invoiceDate: "2024-01-19",
    dispatchDate: "2024-01-20",
    deliveryDate: null,
    expectedDeliveryDate: "2024-01-24",
    billToParty: "Super Mart",
    city: "Mysore",
    state: "Karnataka",
    materialCode: "MAT-4004",
    productName: "Good Knight Liquid",
    qtyCase: 320,
    qtyKg: 640,
    transporter: "TCI Express",
    lrNo: "LR-78948",
    ewbNo: "EWB-123456792",
    consignmentStatus: "Out for Delivery",
    podStatus: "Pending",
    delayFlag: "On Time",
    delayReason: null,
  },
  {
    id: "SHP005",
    invoiceNumber: "INV-2024-001238",
    companyName: "Dabur India",
    warehouse: "Kolkata East",
    orderDate: "2024-01-19",
    invoiceDate: "2024-01-20",
    dispatchDate: "2024-01-21",
    deliveryDate: "2024-01-24",
    expectedDeliveryDate: "2024-01-24",
    billToParty: "Wellness Store",
    city: "Howrah",
    state: "West Bengal",
    materialCode: "MAT-6005",
    productName: "Dabur Chyawanprash",
    qtyCase: 200,
    qtyKg: 200,
    transporter: "Safexpress",
    lrNo: "LR-78949",
    ewbNo: "EWB-123456793",
    consignmentStatus: "Delivered",
    podStatus: "Received",
    delayFlag: "On Time",
    delayReason: null,
  },
  {
    id: "SHP006",
    invoiceNumber: "INV-2024-001239",
    companyName: "Reliance Industries",
    warehouse: "Ahmedabad",
    orderDate: "2024-01-20",
    invoiceDate: "2024-01-21",
    dispatchDate: "2024-01-22",
    deliveryDate: null,
    expectedDeliveryDate: "2024-01-26",
    billToParty: "Reliance Fresh",
    city: "Surat",
    state: "Gujarat",
    materialCode: "MAT-8006",
    productName: "Jio Phone Accessories",
    qtyCase: 450,
    qtyKg: 225,
    transporter: "VRL Logistics",
    lrNo: "LR-78950",
    ewbNo: "EWB-123456794",
    consignmentStatus: "In Transit",
    podStatus: "Pending",
    delayFlag: "On Time",
    delayReason: null,
  },
  {
    id: "SHP007",
    invoiceNumber: "INV-2024-001240",
    companyName: "Tata Steel",
    warehouse: "Jaipur",
    orderDate: "2024-01-21",
    invoiceDate: "2024-01-22",
    dispatchDate: "2024-01-23",
    deliveryDate: null,
    expectedDeliveryDate: "2024-01-27",
    billToParty: "Construction Hub",
    city: "Jodhpur",
    state: "Rajasthan",
    materialCode: "MAT-2007",
    productName: "TMT Steel Bars",
    qtyCase: 100,
    qtyKg: 10000,
    transporter: "Rivigo",
    lrNo: "LR-78951",
    ewbNo: "EWB-123456795",
    consignmentStatus: "Pending",
    podStatus: "Not Available",
    delayFlag: "On Time",
    delayReason: null,
  },
  {
    id: "SHP008",
    invoiceNumber: "INV-2024-001241",
    companyName: "Mahindra Logistics",
    warehouse: "Hyderabad Metro",
    orderDate: "2024-01-22",
    invoiceDate: "2024-01-23",
    dispatchDate: "2024-01-24",
    deliveryDate: "2024-01-28",
    expectedDeliveryDate: "2024-01-27",
    billToParty: "Auto Parts Store",
    city: "Secunderabad",
    state: "Telangana",
    materialCode: "MAT-9008",
    productName: "Vehicle Spare Parts",
    qtyCase: 75,
    qtyKg: 375,
    transporter: "Ecom Express",
    lrNo: "LR-78952",
    ewbNo: "EWB-123456796",
    consignmentStatus: "Delivered",
    podStatus: "Pending",
    delayFlag: "Delayed",
    delayReason: "Vehicle Breakdown",
  },
]

export const uploadHistory = [
  {
    id: "UPL001",
    fileName: "master_data_jan_2024.xlsx",
    uploadedBy: "Rajesh Kumar",
    uploadTimestamp: "2024-01-25 14:30:00",
    rowsProcessed: 1250,
    validationErrors: 3,
    status: "Completed",
  },
  {
    id: "UPL002",
    fileName: "shipments_week3.xlsx",
    uploadedBy: "Priya Singh",
    uploadTimestamp: "2024-01-24 09:15:00",
    rowsProcessed: 856,
    validationErrors: 0,
    status: "Completed",
  },
  {
    id: "UPL003",
    fileName: "chennai_hub_data.xlsx",
    uploadedBy: "Arun Patel",
    uploadTimestamp: "2024-01-23 16:45:00",
    rowsProcessed: 432,
    validationErrors: 12,
    status: "Completed with Errors",
  },
  {
    id: "UPL004",
    fileName: "delhi_region_q1.xlsx",
    uploadedBy: "Neha Sharma",
    uploadTimestamp: "2024-01-22 11:20:00",
    rowsProcessed: 2100,
    validationErrors: 0,
    status: "Completed",
  },
]
