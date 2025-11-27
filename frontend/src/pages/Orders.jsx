import React, { useContext } from "react";
import Title from "../components/Title";
import { ShopContext } from "../Context/ShopContext";

// Utility function to determine status color
const getStatusColor = (status) => {
  switch (status?.toLowerCase()) {
    case "shipped":
      return "text-indigo-600 bg-indigo-100 border-indigo-600";
    case "delivered":
      return "text-green-600 bg-green-100 border-green-600";
    case "canceled":
      return "text-red-600 bg-red-100 border-red-600";
    case "pending":
    default:
      return "text-yellow-600 bg-yellow-100 border-yellow-600";
  }
};

function Orders() {
  const { orders, currency } = useContext(ShopContext);

  if (!orders || orders.length === 0) {
    return (
      <div className="min-h-screen pt-20 text-center text-gray-600 bg-gray-50">
        <Title text1="MY" text2="ORDERS" />
        <p className="mt-5 text-lg">You have no orders yet. Start shopping!</p>
        
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-14 pb-10 bg-gray-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Title Section */}
        <div className="mb-8">
          <Title text1="MY" text2="ORDERS" />
        </div>

        {/* Orders List */}
        <div className="flex flex-col gap-6">
          {orders?.map((order, orderIndex) => (
            <div
              key={orderIndex}
              // Enhanced card style for each order
              className="bg-white shadow-lg rounded-xl p-4 sm:p-6 transition duration-300 hover:shadow-xl border border-gray-100"
            >
              {/* Order Header: Date and Status Indicator */}
              <div className="flex justify-between items-center pb-3 mb-4 border-b border-gray-200">
                <p className="text-sm font-semibold text-gray-500">
                  Order Date:{" "}
                  <span className="text-gray-800 font-medium">
                    {new Date(order.date).toLocaleDateString()}
                  </span>
                </p>
                <div className="flex items-center gap-2">
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full border ${getStatusColor(
                      order?.status
                    )}`}
                  >
                    {order?.status
  ? order.status.charAt(0).toUpperCase() + order.status.slice(1)
  : "Processing"}

                  </span>
                </div>
              </div>

              {/* Order Items */}
              <div className="flex flex-col gap-5">
                {order?.items?.map((item, index) => (
                  <div
                    key={index}
                    // Item row layout, better on mobile
                    className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-5 gap-4 items-center border-b border-dashed pb-4 last:border-b-0 last:pb-0"
                  >
                    {/* Product Info (Col 1-2 on desktop) */}
                    <div className="flex items-start gap-4 md:col-span-2">
                      <img
                        src={item?.productId?.image?.[0] || "/no-image.png"}
                        alt={item?.productId?.name || "Product"}
                        className="w-16 h-16 sm:w-20 sm:h-20 object-cover rounded-md border border-gray-200 flex-shrink-0"
                      />

                      <div className="flex flex-col justify-center">
                        <p className="text-base font-semibold text-gray-800">
                          {item?.productId?.name || "Unknown Product"}
                        </p>
                        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-1 text-sm text-gray-600">
                          <p>
                            **Price:**{" "}
                            <span className="font-medium text-gray-700">
                              {currency}
                              {item?.productId?.price || "0"}
                            </span>
                          </p>
                          <p>
                            **Qty:**{" "}
                            <span className="font-medium text-gray-700">
                              {item?.quantity}
                            </span>
                          </p>
                          <p>
                            **Size:**{" "}
                            <span className="font-medium text-gray-700">
                              {item?.size}
                            </span>
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Total Price (Col 3 on desktop) */}
                    <div className="md:col-span-1 flex justify-start md:justify-center">
                        <p className="text-sm font-semibold text-gray-800 md:text-base">
                            Total: <span className="text-lg font-bold text-gray-900 ml-1">
                                {currency}
                                {((item?.productId?.price || 0) * (item?.quantity || 0)).toFixed(2)}
                            </span>
                        </p>
                    </div>

                    {/* Track Button (Col 4 on desktop) */}
                    <div className="md:col-span-1 flex justify-start md:justify-end">
                      <button className="h-10 w-full md:w-36 text-sm font-semibold rounded-lg border border-indigo-600 text-indigo-600 bg-white hover:bg-indigo-600 hover:text-white transition duration-200 shadow-md hover:shadow-lg">
                        Track Order
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Orders;