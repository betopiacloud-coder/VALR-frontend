// import React, { useState } from "react";
// import { Search, Filter, MoreVertical, X } from "lucide-react";
// import { useGetPaymentListQuery } from "../../redux/features/baseApi";
// import Pagination from "../../Layout/Pagination/Pagination";

// export default function Payment() {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedPayment, setSelectedPayment] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const [currentPage, setCurrentPage] = useState(1);
//   const itemsPerPage = 10;
//   const { data: paymentInfo = [] } = useGetPaymentListQuery();

//   const totalPages = Math.ceil(paymentInfo.length / itemsPerPage);
//   const paginatedData = paymentInfo.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   return (
//     <div className=" bg-gray-50 min-h-screen">
//       {/* Table */}
//       <div className="overflow-x-auto">
//         <table className="table w-full">
//           <thead>
//             <tr className="bg-[#0A3161] text-white">
//               <th className="py-3 px-4">User</th>
//               <th className="py-3 px-4">Email</th>
//               <th className="py-3 px-4">Amount</th>
//               <th className="py-3 px-4">Plan</th>
//               <th className="py-3 px-4">Status</th>

//               <th className="py-3 px-4">Date</th>
//             </tr>
//           </thead>
//           <tbody>
//             {paymentInfo?.map((payment, index) => (
//               <tr key={index} className="border-b dark:text-gray-900">
//                 <td className="py-3 px-4">
//                   <div>
//                     <p className="font-medium">{payment?.user_name}</p>
//                   </div>
//                 </td>
//                 <td className="py-3 px-4">{payment?.user_email}</td>
//                 <td className="py-3 px-4">
//                   {payment?.amount ? `$${payment.amount}` : "0"}
//                 </td>
//                 <td className="py-3 px-4">
//                   {payment.plan ? `${payment.plan}` : "Free"}
//                 </td>
//                 <td className="py-3 px-4">
//                   {payment.status ? `${payment.status}` : "Free"}
//                 </td>

//                 <td className="py-3 px-4 flex flex-col">
//                   <h1>
//                     Start Date:{" "}
//                     <span className="font-semibold">
//                       {payment?.start_date &&
//                         new Date(payment.start_date).toLocaleDateString()}
//                     </span>
//                   </h1>
//                   <h1>
//                     End Date:{" "}
//                     <span className="font-semibold">
//                       {payment?.end_date &&
//                         new Date(payment.end_date).toLocaleDateString()}
//                     </span>
//                   </h1>
//                 </td>
//               </tr>
//             ))}
//           </tbody>
//         </table>
//       </div>
//       <Pagination
//         currentPage={currentPage}
//         totalPages={totalPages}
//         onPageChange={(p) => setCurrentPage(p)}
//       />
//     </div>
//   );
// }

import React, { useState } from "react";
import { useGetPaymentListQuery } from "../../redux/features/baseApi";
import Pagination from "../../Layout/Pagination/Pagination";

export default function Payment() {
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 10;

  const {
    data: paymentInfo = [],
    isLoading,
    isError,
  } = useGetPaymentListQuery();

  const totalPages = Math.ceil(paymentInfo.length / itemsPerPage);

  const paginatedData = paymentInfo.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (pageNumber) => {
    setCurrentPage(pageNumber);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64">
        <span className="loading loading-bars loading-lg text-[#0A3161]"></span>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="text-center py-10 text-red-500">
        Failed to load payment data.
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen p-4">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Payment History</h1>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="table w-full border-collapse">
            <thead>
              <tr className="bg-[#0A3161] text-white text-sm">
                <th className="py-4 px-6 text-left font-semibold">User</th>
                <th className="py-4 px-6 text-left font-semibold">Email</th>
                <th className="py-4 px-6 text-left font-semibold">Amount</th>
                <th className="py-4 px-6 text-left font-semibold">Plan</th>
                <th className="py-4 px-6 text-left font-semibold">Status</th>
                <th className="py-4 px-6 text-left font-semibold">
                  Billing Period
                </th>
              </tr>
            </thead>
            <tbody>
              {paginatedData.length > 0 ? (
                paginatedData.map((payment, index) => (
                  <tr
                    key={payment.id || index}
                    className="border-b hover:bg-gray-50 transition-colors"
                  >
                    <td className="py-4 px-6 font-medium text-gray-800">
                      {payment?.user_name || "N/A"}
                    </td>
                    <td className="py-4 px-6 text-gray-600">
                      {payment?.user_email || "N/A"}
                    </td>
                    <td className="py-4 px-6 font-bold text-gray-700">
                      {payment?.amount ? `$${payment.amount}` : "$0"}
                    </td>
                    <td className="py-4 px-6">
                      <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-md text-xs font-semibold uppercase">
                        {payment.plan || "Free"}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium 
                        ${
                          payment.status?.toLowerCase() === "completed" ||
                          payment.status?.toLowerCase() === "active"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {payment.status || "Pending"}
                      </span>
                    </td>
                    <td className="py-4 px-6 text-xs text-gray-500">
                      <div className="flex flex-col gap-1">
                        <span className="flex items-center gap-1">
                          <b className="text-gray-700">Start:</b>{" "}
                          {payment?.start_date
                            ? new Date(payment.start_date).toLocaleDateString()
                            : "N/A"}
                        </span>
                        <span className="flex items-center gap-1">
                          <b className="text-gray-700">End:</b>{" "}
                          {payment?.end_date
                            ? new Date(payment.end_date).toLocaleDateString()
                            : "N/A"}
                        </span>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="6"
                    className="py-10 text-center text-gray-500 italic"
                  >
                    No payment records found.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
