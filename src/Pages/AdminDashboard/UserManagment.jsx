// import { useState, useMemo } from "react";
// import { Search, Ellipsis, ChevronLeft, ChevronRight } from "lucide-react";
// import { useGetUsersQuery } from "../../redux/features/baseApi";
// import UserModal from "./Modal/UserModal";
// import Pagination from "../../Layout/Pagination/Pagination";

// export default function UserManagement() {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedUserId, setSelectedUserId] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [currentPage, setCurrentPage] = useState(1);
//   const usersPerPage = 10;

//   const { data: allUsers = [], isLoading, isError } = useGetUsersQuery();
//   console.log("allUsers", allUsers);

//   const filteredUsers = useMemo(() => {
//     if (!allUsers) return [];
//     return allUsers.filter((user) => {
//       const name = user.user?.user_profile?.name?.toLowerCase() || "";
//       const email = user.user?.email?.toLowerCase() || "";
//       return (
//         name.includes(searchTerm.toLowerCase()) ||
//         email.includes(searchTerm.toLowerCase())
//       );
//     });
//   }, [allUsers, searchTerm]);

//   const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
//   const paginatedUsers = filteredUsers.slice(
//     (currentPage - 1) * usersPerPage,
//     currentPage * usersPerPage
//   );

//   const openModal = (userId) => {
//     setSelectedUserId(userId);
//     setIsModalOpen(true);
//     document.body.classList.add("overflow-hidden");
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     document.body.classList.remove("overflow-hidden");
//     setTimeout(() => {
//       setSelectedUserId(null);
//     }, 300);
//   };

//   const handlePageChange = (page) => {
//     if (page >= 1 && page <= totalPages) {
//       setCurrentPage(page);
//     }
//   };

//   if (isError) {
//     return (
//       <div className="text-red-500 text-center py-8">Error loading users</div>
//     );
//   }

//   return (
//     <div className="bg-gray-50 min-h-screen">
//       <h1 className="text-2xl font-bold text-gray-800 mb-6">User Management</h1>

//       <div className="flex flex-col md:flex-row justify-end items-start md:items-center gap-4 mb-6">
//         <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 w-full md:w-auto ">
//           <div className="relative w-full sm:w-64 ">
//             <input
//               type="text"
//               placeholder="Search users..."
//               className="w-full px-4 py-2 pl-10 border bg-white border-gray-300 rounded-lg transition-all"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
//           </div>
//         </div>
//       </div>

//       <div className="bg-white rounded-lg shadow overflow-hidden">
//         <div className="overflow-x-auto">
//           <table className="w-full">
//             <thead>
//               <tr className="bg-[#0A3161] text-white">
//                 <th className="py-3 px-4 text-left">User</th>
//                 <th className="py-3 px-4 text-left">Account Status</th>
//                 <th className="py-3 px-4 text-left">Role</th>
//                 <th className="py-3 px-4 text-left">Join Date</th>
//                 <th className="py-3 px-4 text-center">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {isLoading ? (
//                 <tr>
//                   <td colSpan={5} className="py-8 text-center text-gray-500">
//                     Loading users...
//                   </td>
//                 </tr>
//               ) : paginatedUsers.length > 0 ? (
//                 paginatedUsers.map((user, index) => (
//                   <tr
//                     key={user.id || index}
//                     className={`border-b hover:bg-gray-50 transition-colors ${index % 2 === 0 ? "bg-white" : "bg-gray-50"}`}
//                   >
//                     <td className="py-3 px-4">
//                       <div>
//                         <p className="font-medium text-gray-800">
//                           {user.user?.user_profile?.name || "N/A"}
//                         </p>
//                         <p className="text-sm text-gray-500">
//                           {user.user?.email || "N/A"}
//                         </p>
//                       </div>
//                     </td>
//                     <td className="py-3 px-4">
//                       <span
//                         className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
//                           user.status === "Active" || user.status === "premium"
//                             ? "bg-green-100 text-green-800"
//                             : "bg-yellow-100 text-yellow-800"
//                         }`}
//                       >
//                         {user.status || "N/A"}
//                       </span>
//                     </td>
//                     <td className="py-3 px-4 text-gray-700">
//                       {user.user?.role || "N/A"}
//                     </td>
//                     <td className="py-3 px-4 text-gray-700">
//                       {user.user?.user_profile?.joined_date
//                         ? new Date(
//                             user.user.user_profile.joined_date
//                           ).toLocaleDateString("en-US", {
//                             year: "numeric",
//                             month: "long",
//                             day: "numeric",
//                           })
//                         : "N/A"}
//                     </td>
//                     <td className="py-3 px-4 text-center">
//                       <button
//                         className="p-1 rounded-full hover:bg-gray-200 transition-colors"
//                         onClick={() => openModal(user.id)}
//                         aria-label={`View details for ${user.user?.user_profile?.name || "user"}`}
//                       >
//                         <Ellipsis className="h-5 w-5 text-gray-600" />
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={5} className="py-8 text-center text-gray-500">
//                     No users found matching your search criteria.
//                   </td>
//                 </tr>
//               )}
//             </tbody>
//           </table>
//         </div>
//       </div>

//       <Pagination
//         currentPage={currentPage}
//         totalPages={totalPages}
//         onPageChange={handlePageChange}
//       />

//       <UserModal
//         userInfo={allUsers}
//         selectedUserId={selectedUserId}
//         isModalOpen={isModalOpen}
//         closeModal={closeModal}
//       />
//     </div>
//   );
// }

import { useState, useMemo } from "react";
import { Search, Ellipsis, X } from "lucide-react";
import { useGetUsersQuery } from "../../redux/features/baseApi";
import UserModal from "./Modal/UserModal";
import Pagination from "../../Layout/Pagination/Pagination";

export default function UserManagement() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [roleFilter, setRoleFilter] = useState("all");
  const [selectedUserId, setSelectedUserId] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const usersPerPage = 10;

  const { data: allUsers = [], isLoading, isError } = useGetUsersQuery();
  console.log(allUsers, "allusers");

  // Get unique statuses and roles for filter dropdowns
  const { uniqueStatuses, uniqueRoles } = useMemo(() => {
    const statuses = new Set();
    const roles = new Set();

    allUsers.forEach((subscription) => {
      if (subscription.status) statuses.add(subscription.status);
      if (subscription.user?.role) roles.add(subscription.user.role);
    });

    return {
      uniqueStatuses: Array.from(statuses),
      uniqueRoles: Array.from(roles),
    };
  }, [allUsers]);

  const filteredUsers = useMemo(() => {
    if (!allUsers) return [];
    return allUsers.filter((subscription) => {
      const name = subscription.user?.user_profile?.name?.toLowerCase() || "";
      const email = subscription.user?.email?.toLowerCase() || "";
      const searchLower = searchTerm.toLowerCase();

      // Search filter (name or email)
      const matchesSearch =
        name.includes(searchLower) || email.includes(searchLower);

      // Status filter
      const matchesStatus =
        statusFilter === "all" || subscription.status === statusFilter;

      // Role filter
      const matchesRole =
        roleFilter === "all" || subscription.user?.role === roleFilter;

      return matchesSearch && matchesStatus && matchesRole;
    });
  }, [allUsers, searchTerm, statusFilter, roleFilter]);

  const totalPages = Math.ceil(filteredUsers.length / usersPerPage);
  const paginatedUsers = filteredUsers.slice(
    (currentPage - 1) * usersPerPage,
    currentPage * usersPerPage
  );

  const openModal = (userId) => {
    setSelectedUserId(userId);
    setIsModalOpen(true);
    document.body.classList.add("overflow-hidden");
  };

  const closeModal = () => {
    setIsModalOpen(false);
    document.body.classList.remove("overflow-hidden");
    setTimeout(() => {
      setSelectedUserId(null);
    }, 300);
  };

  const handlePageChange = (page) => {
    if (page >= 1 && page <= totalPages) {
      setCurrentPage(page);
    }
  };

  const clearAllFilters = () => {
    setSearchTerm("");
    setStatusFilter("all");
    setRoleFilter("all");
    setCurrentPage(1);
  };

  const hasActiveFilters =
    searchTerm !== "" || statusFilter !== "all" || roleFilter !== "all";

  // Reset to page 1 when filters change
  useMemo(() => {
    setCurrentPage(1);
  }, [searchTerm, statusFilter, roleFilter]);

  if (isError) {
    return (
      <div className="text-red-500 text-center py-8">Error loading users</div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">User Management</h1>

      {/* Filters Section */}
      <div className="bg-white rounded-lg shadow p-4 mb-6">
        <div className="flex flex-col lg:flex-row gap-4">
          {/* Search Input */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="Search by name or email..."
              className="w-full px-4 py-2 pl-10 border bg-white border-gray-300 rounded-lg transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          </div>

          {/* Status Filter */}
          <div className="w-full lg:w-48">
            <select
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
            >
              <option value="all">All Statuses</option>
              {uniqueStatuses.map((status) => (
                <option key={status} value={status}>
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Role Filter */}
          <div className="w-full lg:w-48">
            <select
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-white transition-all focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={roleFilter}
              onChange={(e) => setRoleFilter(e.target.value)}
            >
              <option value="all">All Roles</option>
              {uniqueRoles.map((role) => (
                <option key={role} value={role}>
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </option>
              ))}
            </select>
          </div>

          {/* Clear Filters Button */}
          {hasActiveFilters && (
            <button
              onClick={clearAllFilters}
              className="flex items-center justify-center gap-2 px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg transition-colors whitespace-nowrap"
            >
              <X className="h-4 w-4" />
              Clear Filters
            </button>
          )}
        </div>

        {/* Active Filters Display */}
        {hasActiveFilters && (
          <div className="flex flex-wrap gap-2 mt-4 pt-4 border-t border-gray-200">
            <span className="text-sm text-gray-600">Active filters:</span>
            {searchTerm && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                Search: "{searchTerm}"
                <button
                  onClick={() => setSearchTerm("")}
                  className="hover:bg-blue-200 rounded-full p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
            {statusFilter !== "all" && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm">
                Status:{" "}
                {statusFilter.charAt(0).toUpperCase() + statusFilter.slice(1)}
                <button
                  onClick={() => setStatusFilter("all")}
                  className="hover:bg-green-200 rounded-full p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
            {roleFilter !== "all" && (
              <span className="inline-flex items-center gap-1 px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                Role: {roleFilter.charAt(0).toUpperCase() + roleFilter.slice(1)}
                <button
                  onClick={() => setRoleFilter("all")}
                  className="hover:bg-purple-200 rounded-full p-0.5"
                >
                  <X className="h-3 w-3" />
                </button>
              </span>
            )}
          </div>
        )}
      </div>

      {/* Results Count */}
      <div className="mb-4 text-sm text-gray-600">
        Showing {paginatedUsers.length} of {filteredUsers.length} users
        {filteredUsers.length !== allUsers.length &&
          ` (filtered from ${allUsers.length} total)`}
      </div>

      {/* Users Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-[#0A3161] text-white">
                <th className="py-3 px-4 text-left">User</th>
                <th className="py-3 px-4 text-left">Account Status</th>
                <th className="py-3 px-4 text-left">Role</th>
                <th className="py-3 px-4 text-left">Join Date</th>
                <th className="py-3 px-4 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray-500">
                    Loading users...
                  </td>
                </tr>
              ) : paginatedUsers.length > 0 ? (
                paginatedUsers.map((subscription, index) => (
                  <tr
                    key={subscription.id || index}
                    className={`border-b hover:bg-gray-50 transition-colors ${
                      index % 2 === 0 ? "bg-white" : "bg-gray-50"
                    }`}
                  >
                    <td className="py-3 px-4">
                      <div>
                        <p className="font-medium text-gray-800">
                          {subscription.user?.user_profile?.name || "N/A"}
                        </p>
                        <p className="text-sm text-gray-500">
                          {subscription.user?.email || "N/A"}
                        </p>
                      </div>
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                          subscription.status === "premium"
                            ? "bg-green-100 text-green-800"
                            : subscription.status === "active"
                              ? "bg-blue-100 text-blue-800"
                              : "bg-yellow-100 text-yellow-800"
                        }`}
                      >
                        {subscription.status
                          ? subscription.status.charAt(0).toUpperCase() +
                            subscription.status.slice(1)
                          : "N/A"}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-700">
                      {subscription.user?.role
                        ? subscription.user.role.charAt(0).toUpperCase() +
                          subscription.user.role.slice(1)
                        : "N/A"}
                    </td>
                    <td className="py-3 px-4 text-gray-700">
                      {subscription.user?.user_profile?.joined_date
                        ? new Date(
                            subscription.user.user_profile.joined_date
                          ).toLocaleDateString("en-US", {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })
                        : "N/A"}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <button
                        className="p-1 rounded-full hover:bg-gray-200 transition-colors"
                        onClick={() => openModal(subscription.id)}
                        aria-label={`View details for ${
                          subscription.user?.user_profile?.name || "user"
                        }`}
                      >
                        <Ellipsis className="h-5 w-5 text-gray-600" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={5} className="py-8 text-center text-gray-500">
                    No users found matching your search criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <Pagination
          currentPage={currentPage}
          totalPages={totalPages}
          onPageChange={handlePageChange}
        />
      )}

      {/* User Modal */}
      <UserModal
        userInfo={allUsers}
        selectedUserId={selectedUserId}
        isModalOpen={isModalOpen}
        closeModal={closeModal}
      />
    </div>
  );
}
