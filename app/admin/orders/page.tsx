"use client";

import Link from "next/link";

import { useCallback, useEffect, useState } from "react";
import { listOrders, updateOrderStatus } from "@/lib/api/orders.functions";

type Orders = Awaited<ReturnType<typeof listOrders>>["orders"];

function AdminOrdersPage() {
  const [orders, setOrders] = useState<Orders>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("");

  const load = useCallback(async () => {
    setLoading(true);
    const result = await listOrders({ data: { status: filter || undefined } });
    setOrders(result.orders);
    setTotal(result.total);
    setLoading(false);
  }, [filter]);

  useEffect(() => {
    void load();
  }, [load]);

  async function handleStatusChange(
    orderNumber: string,
    status: "pending" | "processing" | "shipped" | "delivered" | "cancelled",
  ) {
    await updateOrderStatus({ data: { orderNumber, status } });
    await load();
  }

  return (
    <div className="min-h-screen bg-gray-50 p-4 sm:p-8">
      <div className="mx-auto max-w-6xl">
        <div className="mb-6 flex flex-col gap-4 sm:mb-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="font-serif text-2xl font-semibold sm:text-3xl">Orders</h1>
            <p className="mt-1 text-sm text-gray-500">{total} total orders</p>
          </div>
          <Link
            href="/admin"
            className="self-start rounded border border-gray-300 px-4 py-2 text-sm text-gray-600 hover:bg-gray-100"
          >
            ← Back to Dashboard
          </Link>
        </div>

        <div className="mb-6 flex flex-wrap gap-2">
          {["", "pending", "processing", "shipped", "delivered", "cancelled"].map((s) => (
            <button
              key={s}
              onClick={() => setFilter(s)}
              className={`rounded px-3 py-1.5 text-xs font-semibold uppercase tracking-wider ${
                filter === s
                  ? "bg-foreground text-white"
                  : "border border-gray-300 text-gray-600 hover:bg-gray-100"
              }`}
            >
              {s || "All"}
            </button>
          ))}
        </div>

        {loading ? (
          <p className="text-gray-400">Loading...</p>
        ) : orders.length === 0 ? (
          <p className="text-gray-400">No orders found.</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border border-gray-200 bg-white shadow-sm">
            <table className="w-full min-w-[860px] text-left text-sm">
              <thead className="border-b bg-gray-50 text-xs uppercase text-gray-500">
                <tr>
                  <th className="px-4 py-3 font-medium">Order</th>
                  <th className="px-4 py-3 font-medium">Date</th>
                  <th className="px-4 py-3 font-medium">Customer</th>
                  <th className="px-4 py-3 font-medium">Total</th>
                  <th className="px-4 py-3 font-medium">Status</th>
                  <th className="px-4 py-3 font-medium">Payment</th>
                  <th className="px-4 py-3 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {orders.map((o) => (
                  <tr key={o.orderNumber} className="hover:bg-gray-50">
                    <td className="px-4 py-3 font-mono text-xs font-medium">{o.orderNumber}</td>
                    <td className="px-4 py-3 text-gray-500">
                      {new Date(o.createdAt).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3">
                      <div className="font-medium">{o.customerName}</div>
                      <div className="text-xs text-gray-400">{o.customerEmail}</div>
                    </td>
                    <td className="px-4 py-3 font-semibold">On request</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-block rounded px-2 py-0.5 text-xs font-semibold ${
                          o.status === "delivered"
                            ? "bg-green-100 text-green-700"
                            : o.status === "shipped"
                              ? "bg-blue-100 text-blue-700"
                              : o.status === "processing"
                                ? "bg-yellow-100 text-yellow-700"
                                : o.status === "cancelled"
                                  ? "bg-red-100 text-red-700"
                                  : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {o.status}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`text-xs font-semibold ${o.paymentStatus === "paid" ? "text-green-600" : "text-red-600"}`}
                      >
                        {o.paymentStatus}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <select
                        value={o.status}
                        onChange={(e) =>
                          handleStatusChange(
                            o.orderNumber,
                            e.target.value as
                              | "pending"
                              | "processing"
                              | "shipped"
                              | "delivered"
                              | "cancelled",
                          )
                        }
                        className="rounded border border-gray-300 px-2 py-1 text-xs outline-none"
                      >
                        <option value="pending">Pending</option>
                        <option value="processing">Processing</option>
                        <option value="shipped">Shipped</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}

export default AdminOrdersPage;
