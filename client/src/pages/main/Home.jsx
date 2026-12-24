
import { useState } from "react";
import {
  LayoutDashboard,
  Package,
  ShoppingCart,
  Boxes,
  Users,
  ChartNoAxesCombined,
  Settings,
  Search,
  Bell,
  Menu,
  X,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  MoreHorizontal,
  ChevronDown,
  TrendingUp,
} from "lucide-react";

const navItems = [
  { name: "Dashboard", icon: LayoutDashboard },
  { name: "Products", icon: Package },
  { name: "Sales", icon: ShoppingCart },
  { name: "Inventory", icon: Boxes },
  { name: "Customers", icon: Users },
  { name: "Reports", icon: ChartNoAxesCombined },
];

const stats = [
  {
    title: "Total Revenue",
    value: "Rs. 248,500",
    change: "+12.5%",
    positive: true,
    icon: TrendingUp,
  },
  {
    title: "Total Sales",
    value: "1,284",
    change: "+8.2%",
    positive: true,
    icon: ShoppingCart,
  },
  {
    title: "Total Products",
    value: "356",
    change: "+4.3%",
    positive: true,
    icon: Package,
  },
  {
    title: "Low Stock Items",
    value: "12",
    change: "-2.4%",
    positive: false,
    icon: Boxes,
  },
];

const transactions = [
  {
    id: "#INV-1024",
    customer: "Ali Ahmed",
    date: "24 Dec, 2026",
    amount: "Rs. 12,500",
    status: "Paid",
  },
  {
    id: "#INV-1023",
    customer: "Sara Khan",
    date: "24 Dec, 2026",
    amount: "Rs. 8,200",
    status: "Paid",
  },
  {
    id: "#INV-1022",
    customer: "Usman Tariq",
    date: "23 Dec, 2026",
    amount: "Rs. 4,500",
    status: "Pending",
  },
  {
    id: "#INV-1021",
    customer: "Hassan Ali",
    date: "23 Dec, 2026",
    amount: "Rs. 15,800",
    status: "Paid",
  },
];

const lowStock = [
  { name: "Wireless Mouse", category: "Electronics", stock: 3 },
  { name: "USB Keyboard", category: "Accessories", stock: 5 },
  { name: "Phone Charger", category: "Electronics", stock: 2 },
  { name: "Bluetooth Speaker", category: "Electronics", stock: 4 },
];

const salesData = [
  { day: "Mon", value: 45 },
  { day: "Tue", value: 65 },
  { day: "Wed", value: 50 },
  { day: "Thu", value: 85 },
  { day: "Fri", value: 60 },
  { day: "Sat", value: 95 },
  { day: "Sun", value: 72 },
];

function Sidebar({ active, setActive, open, setOpen }) {
  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-40 bg-black/30 lg:hidden"
          onClick={() => setOpen(false)}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex h-screen w-64 flex-col border-r border-gray-200 bg-white transition-transform duration-200 ${
          open ? "translate-x-0" : "-translate-x-full"
        } lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="flex h-16 shrink-0 items-center justify-between border-b border-gray-100 px-6">
          <h1 className="text-xl font-bold tracking-tight text-gray-900">
            retail<span className="text-[#F36B21]">spoint</span>
          </h1>

          <button
            onClick={() => setOpen(false)}
            className="text-gray-500 lg:hidden"
          >
            <X size={20} />
          </button>
        </div>

        {/* Navigation */}
        <div className="flex-1 overflow-y-auto px-4 py-6">
          <p className="mb-3 px-3 text-xs font-semibold uppercase tracking-wider text-gray-400">
            Workspace
          </p>

          <nav className="space-y-1">
            {navItems.map(({ name, icon: Icon }) => (
              <button
                key={name}
                onClick={() => {
                  setActive(name);
                  setOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                  active === name
                    ? "bg-orange-50 text-[#F36B21]"
                    : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                }`}
              >
                <Icon size={18} />
                {name}
              </button>
            ))}
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="shrink-0 border-t border-gray-100 p-4">
          <button
            onClick={() => {
              setActive("Settings");
              setOpen(false);
            }}
            className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium ${
              active === "Settings"
                ? "bg-orange-50 text-[#F36B21]"
                : "text-gray-500 hover:bg-gray-50"
            }`}
          >
            <Settings size={18} />
            Settings
          </button>

          <div className="mt-5 flex items-center gap-3 rounded-lg bg-gray-50 p-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-orange-100 text-sm font-semibold text-[#F36B21]">
              RS
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-gray-800">
                My Business
              </p>
              <p className="text-xs text-gray-400">Business account</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
}

function SalesChart() {
  return (
    <div className="mt-6">
      <div className="flex h-52 items-end justify-between gap-3 border-b border-gray-100 pb-2">
        {salesData.map((item) => (
          <div
            key={item.day}
            className="flex h-full flex-1 flex-col items-center justify-end gap-2"
          >
            <div
              className="w-full max-w-12 rounded-t-md bg-orange-100 transition hover:bg-[#F36B21]"
              style={{ height: `${item.value}%` }}
              title={`${item.value}%`}
            />

            <span className="text-xs text-gray-400">{item.day}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function Home() {
  const [active, setActive] = useState("Dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="h-screen overflow-hidden bg-[#F8F9FA] text-gray-900">
      <div className="flex h-full">
        {/* Fixed Sidebar */}
        <Sidebar
          active={active}
          setActive={setActive}
          open={sidebarOpen}
          setOpen={setSidebarOpen}
        />

        {/* Main Content */}
        <main className="flex h-full min-w-0 flex-1 flex-col lg:ml-64">
          {/* Topbar */}
          <header className="sticky top-0 z-30 flex h-16 shrink-0 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setSidebarOpen(true)}
                className="text-gray-600 lg:hidden"
              >
                <Menu size={22} />
              </button>

              <div>
                <p className="text-sm font-semibold">{active}</p>
                <p className="hidden text-xs text-gray-400 sm:block">
                  Manage your business in one place
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
              <div className="hidden items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 sm:flex">
                <Search size={16} className="text-gray-400" />

                <input
                  placeholder="Search..."
                  className="w-32 bg-transparent text-sm outline-none placeholder:text-gray-400"
                />

                <span className="text-xs text-gray-400">⌘ K</span>
              </div>

              <button className="relative text-gray-500 hover:text-gray-900">
                <Bell size={19} />
                <span className="absolute -right-0.5 -top-0.5 h-2 w-2 rounded-full bg-[#F36B21]" />
              </button>

              <div className="flex items-center gap-2">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-orange-100 text-sm font-semibold text-[#F36B21]">
                  MS
                </div>

                <div className="hidden sm:block">
                  <p className="text-sm font-semibold">Sarfaraz</p>
                  <p className="text-xs text-gray-400">Admin</p>
                </div>

                <ChevronDown
                  size={15}
                  className="hidden text-gray-400 sm:block"
                />
              </div>
            </div>
          </header>

          {/* Scrollable Dashboard Content */}
          <div className="flex-1 overflow-y-auto">
            <div className="mx-auto max-w-[1500px] p-4 sm:p-6 lg:p-8">
              {/* Page Heading */}
              <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-bold tracking-tight">
                    Good morning, Sarfaraz
                  </h2>

                  <p className="mt-1 text-sm text-gray-500">
                    Here's what's happening with your business today.
                  </p>
                </div>

                <button className="flex items-center gap-2 rounded-lg bg-[#F36B21] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-orange-600">
                  <Plus size={17} />
                  New Sale
                </button>
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map((stat) => {
                  const Icon = stat.icon;

                  return (
                    <div
                      key={stat.title}
                      className="rounded-xl border border-gray-200 bg-white p-5"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-gray-500">
                          {stat.title}
                        </p>

                        <Icon size={19} className="text-gray-400" />
                      </div>

                      <h3 className="mt-3 text-2xl font-bold tracking-tight">
                        {stat.value}
                      </h3>

                      <div className="mt-3 flex items-center gap-1.5">
                        {stat.positive ? (
                          <ArrowUpRight
                            size={15}
                            className="text-green-600"
                          />
                        ) : (
                          <ArrowDownRight
                            size={15}
                            className="text-red-500"
                          />
                        )}

                        <span
                          className={`text-xs font-semibold ${
                            stat.positive
                              ? "text-green-600"
                              : "text-red-500"
                          }`}
                        >
                          {stat.change}
                        </span>

                        <span className="text-xs text-gray-400">
                          vs last month
                        </span>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Sales Chart and Low Stock */}
              <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-3">
                <section className="rounded-xl border border-gray-200 bg-white p-5 xl:col-span-2">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <h3 className="font-semibold">Sales Overview</h3>
                      <p className="mt-1 text-xs text-gray-400">
                        Your weekly sales performance
                      </p>
                    </div>

                    <button className="flex items-center gap-2 rounded-lg border border-gray-200 px-3 py-2 text-xs font-medium text-gray-600">
                      This week
                      <ChevronDown size={14} />
                    </button>
                  </div>

                  <div className="mt-5">
                    <p className="text-2xl font-bold">Rs. 86,400</p>

                    <p className="mt-1 flex items-center gap-1 text-xs text-green-600">
                      <TrendingUp size={13} />
                      10.5% more than last week
                    </p>
                  </div>

                  <SalesChart />
                </section>

                <section className="rounded-xl border border-gray-200 bg-white p-5">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold">Low Stock</h3>
                      <p className="mt-1 text-xs text-gray-400">
                        Products that need attention
                      </p>
                    </div>

                    <button className="text-gray-400 hover:text-gray-700">
                      <MoreHorizontal size={20} />
                    </button>
                  </div>

                  <div className="mt-5 space-y-4">
                    {lowStock.map((item) => (
                      <div
                        key={item.name}
                        className="flex items-center justify-between gap-3"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-sm font-medium">
                            {item.name}
                          </p>

                          <p className="mt-1 text-xs text-gray-400">
                            {item.category}
                          </p>
                        </div>

                        <span className="shrink-0 rounded-md bg-red-50 px-2.5 py-1.5 text-xs font-semibold text-red-600">
                          {item.stock} left
                        </span>
                      </div>
                    ))}
                  </div>

                  <button className="mt-5 w-full border-t border-gray-100 pt-4 text-sm font-semibold text-[#F36B21] hover:text-orange-700">
                    View inventory
                  </button>
                </section>
              </div>

              {/* Recent Transactions */}
              <section className="mt-6 overflow-hidden rounded-xl border border-gray-200 bg-white">
                <div className="flex flex-wrap items-center justify-between gap-3 p-5">
                  <div>
                    <h3 className="font-semibold">Recent Transactions</h3>
                    <p className="mt-1 text-xs text-gray-400">
                      Latest orders from your business
                    </p>
                  </div>

                  <button className="text-sm font-semibold text-[#F36B21] hover:text-orange-700">
                    View all
                  </button>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full min-w-[650px] text-left text-sm">
                    <thead className="border-y border-gray-100 bg-gray-50 text-xs text-gray-500">
                      <tr>
                        <th className="px-5 py-3 font-medium">Invoice ID</th>
                        <th className="px-5 py-3 font-medium">Customer</th>
                        <th className="px-5 py-3 font-medium">Date</th>
                        <th className="px-5 py-3 font-medium">Amount</th>
                        <th className="px-5 py-3 font-medium">Status</th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-gray-100">
                      {transactions.map((item) => (
                        <tr key={item.id} className="hover:bg-gray-50">
                          <td className="px-5 py-4 font-medium text-gray-800">
                            {item.id}
                          </td>

                          <td className="px-5 py-4 text-gray-600">
                            {item.customer}
                          </td>

                          <td className="px-5 py-4 text-gray-500">
                            {item.date}
                          </td>

                          <td className="px-5 py-4 font-medium">
                            {item.amount}
                          </td>

                          <td className="px-5 py-4">
                            <span
                              className={`rounded-full px-2.5 py-1 text-xs font-medium ${
                                item.status === "Paid"
                                  ? "bg-green-50 text-green-700"
                                  : "bg-yellow-50 text-yellow-700"
                              }`}
                            >
                              {item.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>

              <footer className="mt-8 pb-4 text-center text-xs text-gray-400">
                Retailspoint POS · Manage your business with confidence.
              </footer>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
