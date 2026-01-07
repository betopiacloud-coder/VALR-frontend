// import { Shield, User, Trash2, Edit } from "lucide-react";
// import {
//   useAddAdminMutation,
//   useDeleteAdminMutation,
//   useGetAdminListQuery,
// } from "../../redux/features/baseApi";
// import { toast, Toaster } from "sonner";

// const Admin_handle = () => {
//   const { data: adminList, isLoading, isError } = useGetAdminListQuery("admin");
//   const [deleteAdmin] = useDeleteAdminMutation();
//   const [addAdmin] = useAddAdminMutation();

//   const handleDeleteAdmin = async (user_id) => {
//     const toastId = toast.loading("Processing...");

//     try {
//       const response = await deleteAdmin(user_id).unwrap();
//       console.log(response, "admin delete response");
//       toast.success("Admin deleted successfully!", { id: toastId });
//     } catch (error) {
//       console.error("Delete Error:", error);
//       const msg = error?.data?.message || "Failed to delete admin";
//       toast.error(msg, { id: toastId });
//     }
//   };

//   const handleAddAdmin = async (adminData) => {
//     console.log(adminData, "hello admin");
//   };

//   if (isLoading)
//     return (
//       <div className="flex items-center justify-center h-[70vh]">
//         <div className="text-gray-600 text-lg">
//           <span className="loading loading-bars loading-md"></span>
//         </div>
//       </div>
//     );
//   if (isError)
//     return (
//       <div className="p-10 text-center text-red-500">Error loading data.</div>
//     );

//   return (
//     <div className="bg-white shadow-md rounded-lg overflow-hidden border">
//       <Toaster richColors position="bottom-right" />

//       <div className="px-6 py-4 border-b flex justify-between items-center">
//         <h2 className="text-xl font-semibold text-gray-800">Admin List</h2>
//         <button className="bg-[#0B2A52] text-white px-4 py-2 rounded-md hover:bg-[#0B2A52]/90">
//           + Add New
//         </button>
//       </div>

//       <table className="min-w-full divide-y divide-gray-200">
//         <thead className="bg-gray-50">
//           <tr>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//               Admin
//             </th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//               Role
//             </th>
//             <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
//               Status
//             </th>
//             <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
//               Actions
//             </th>
//           </tr>
//         </thead>
//         <tbody className="bg-white divide-y divide-gray-200">
//           {adminList?.map((admin) => (
//             <tr key={admin.id} className="hover:bg-gray-50 transition">
//               <td className="px-6 py-4 whitespace-nowrap">
//                 <div className="flex items-center">
//                   <div className="h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold">
//                     {admin.name?.charAt(0) || <User size={20} />}
//                   </div>
//                   <div className="ml-4">
//                     <div className="text-sm font-medium text-gray-900">
//                       {admin.name || "N/A"}
//                     </div>
//                     <div className="text-sm text-gray-500">{admin.email}</div>
//                   </div>
//                 </div>
//               </td>
//               <td className="px-6 py-4 whitespace-nowrap">
//                 <span className="flex items-center text-sm text-gray-700 capitalize">
//                   <Shield size={14} className="mr-1 text-blue-500" />
//                   {admin.role}
//                 </span>
//               </td>
//               <td className="px-6 py-4 whitespace-nowrap">
//                 <span
//                   className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full ${
//                     admin.status === "Free Plan"
//                       ? "bg-green-100 text-green-800"
//                       : "bg-gray-100 text-gray-800"
//                   }`}
//                 >
//                   {admin.status}
//                 </span>
//               </td>
//               <td className="px-6 py-4 whitespace-nowrap text-end text-sm font-medium">
//                 <button
//                   onClick={() => handleDeleteAdmin(admin?.id)}
//                   className="text-red-400 hover:text-red-600"
//                 >
//                   <Trash2 size={18} />
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//     </div>
//   );
// };

// export default Admin_handle;

import { useState } from "react";
import { Shield, User, Trash2, X, Loader2, AlertTriangle } from "lucide-react";

import { useForm } from "react-hook-form";
import {
  useAddAdminMutation,
  useDeleteAdminMutation,
  useGetAdminListQuery,
} from "../../redux/features/baseApi";
import { toast, Toaster } from "sonner";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const PASSWORD_REGEX = /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

const Admin_handle = () => {
  const {
    data: adminList,
    isLoading,
    isError,
    refetch,
  } = useGetAdminListQuery("admin");
  const [deleteAdmin] = useDeleteAdminMutation();
  const [addAdmin] = useAddAdminMutation();

  // State Management
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    adminId: null,
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  // Handle Confirmed Delete
  const handleConfirmDelete = async () => {
    const adminId = deleteModal.adminId;
    if (!adminId) return;

    const toastId = toast.loading("Processing...");
    try {
      await deleteAdmin(adminId).unwrap();
      toast.success("Admin deleted successfully!", { id: toastId });
      refetch();
    } catch (error) {
      const msg = error?.data?.message || "Failed to delete admin";
      toast.error(msg, { id: toastId });
    } finally {
      setDeleteModal({ isOpen: false, adminId: null });
    }
  };

  const onSubmit = async (data) => {
    setIsSubmitting(true);
    const toastId = toast.loading("Creating admin account...");

    const payload = {
      ...data,
      name: `${data.first_name} ${data.last_name}`.trim(),
    };

    delete payload.first_name;
    delete payload.last_name;
    console.log(payload, "admn data");

    try {
      const response = await addAdmin(payload).unwrap();
      toast.success(response?.message || "New admin added successfully!", {
        id: toastId,
      });
      setIsModalOpen(false);
      reset();
      refetch();
    } catch (error) {
      const msg = error?.data?.message || "Failed to add admin";
      toast.error(msg, { id: toastId });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading)
    return (
      <div className="flex items-center justify-center h-[70vh]">
        <span className="loading loading-bars loading-md text-gray-600"></span>
      </div>
    );

  if (isError)
    return (
      <div className="p-10 text-center text-red-500 font-medium">
        Error loading admin data.
      </div>
    );

  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden border relative">
      <Toaster richColors position="bottom-right" />

      {/* Header */}
      <div className="px-6 py-4 border-b flex justify-between items-center bg-gray-50/50">
        <h2 className="text-xl font-semibold text-gray-800">Admin List</h2>
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-[#0B2A52] text-white px-4 py-2 rounded-md hover:bg-[#0B2A52]/90 transition-colors flex items-center gap-2"
        >
          <span>+ Add New</span>
        </button>
      </div>

      {/* Table */}
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Admin
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Role
              </th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">
                Status
              </th>
              <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {adminList?.map((admin) => (
              <tr key={admin.id} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <div className="h-10 w-10 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700 font-bold">
                      {admin.name?.charAt(0) || <User size={20} />}
                    </div>
                    <div className="ml-4">
                      <div className="text-sm font-medium text-gray-900">
                        {admin.name}
                      </div>
                      <div className="text-sm lowercase text-gray-500">
                        {admin.email}
                      </div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className="flex items-center text-sm text-gray-700 capitalize">
                    <Shield size={14} className="mr-1 text-blue-500" />
                    {admin.role}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span
                    className={`px-2 inline-flex text-xs leading-5 font-semibold rounded-full bg-green-100 text-green-800`}
                  >
                    Active
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-end text-sm font-medium">
                  <button
                    onClick={() =>
                      setDeleteModal({ isOpen: true, adminId: admin.id })
                    }
                    className="text-red-400 hover:text-red-600 transition-colors"
                  >
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-xl overflow-hidden border animate-in fade-in zoom-in duration-200">
            <div className="flex justify-between items-center px-6 py-4 border-b bg-gray-50">
              <h3 className="text-lg font-bold text-gray-800">Add New Admin</h3>
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  reset();
                }}
                className="text-gray-400 hover:text-gray-600"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="p-6 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">
                    First Name
                  </label>
                  <input
                    {...register("first_name", { required: "Required" })}
                    type="text"
                    className="w-full px-3 py-2 border dark:bg-white rounded-md focus:ring-2 focus:ring-[#0B2A52] outline-none transition-all"
                  />
                  {errors.first_name && (
                    <p className="text-[10px] text-red-500 font-medium">
                      {errors.first_name.message}
                    </p>
                  )}
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-500 uppercase">
                    Last Name
                  </label>
                  <input
                    {...register("last_name")}
                    type="text"
                    className="w-full px-3 py-2 border dark:bg-white rounded-md focus:ring-2 focus:ring-[#0B2A52] outline-none transition-all"
                  />
                  {errors.last_name && (
                    <p className="text-[10px] text-red-500 font-medium">
                      {errors.last_name.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">
                  Email Address
                </label>
                <input
                  {...register("email", {
                    required: "Email is required",
                    pattern: { value: /^\S+@\S+$/i, message: "Invalid email" },
                  })}
                  type="email"
                  className="w-full px-3 py-2 border dark:bg-white rounded-md focus:ring-2 focus:ring-[#0B2A52] outline-none transition-all"
                />
                {errors.email && (
                  <p className="text-[10px] text-red-500 font-medium">
                    {errors.email.message}
                  </p>
                )}
              </div>

              {/* <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">
                  Password
                </label>
                <input
                  {...register("password", {
                    required: "Password is required",
                    pattern: {
                      value: PASSWORD_REGEX,
                      message:
                        "Password must be at least 8 characters and include uppercase, lowercase, number, and special character",
                    },
                  })}
                  type="password"
                  className="w-full px-3 py-2 dark:bg-white border rounded-md focus:ring-2 focus:ring-[#0B2A52] outline-none transition-all"
                />
                {errors.password && (
                  <p className="text-[10px] text-red-500 font-medium">
                    {errors.password.message}
                  </p>
                )}
              </div> */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">
                  Password
                </label>

                <div className="relative">
                  <input
                    {...register("password", {
                      required: "Password is required",
                      pattern: {
                        value: PASSWORD_REGEX,
                        message:
                          "Password must be at least 8 characters and include uppercase, lowercase, number, and special character",
                      },
                    })}
                    type={showPassword ? "text" : "password"}
                    className="w-full px-3 py-2 pr-10 dark:bg-white border rounded-md focus:ring-2 focus:ring-[#0B2A52] outline-none transition-all"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {showPassword ? (
                      <FaEyeSlash size={18} />
                    ) : (
                      <FaEye size={18} />
                    )}
                  </button>
                </div>

                {errors.password && (
                  <p className="text-[10px] text-red-500 font-medium">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">
                  Select Role
                </label>
                <select
                  {...register("role", { required: "Role is required" })}
                  className="w-full px-3 py-2 border rounded-md focus:ring-2 focus:ring-[#0B2A52] outline-none bg-white transition-all appearance-none cursor-pointer"
                >
                  <option value="">Choose a role</option>
                  <option value="admin">Admin</option>
                  <option value="superuser">Super Admin</option>
                </select>
                {errors.role && (
                  <p className="text-[10px] text-red-500 font-medium">
                    {errors.role.message}
                  </p>
                )}
              </div>

              <div className="pt-4 flex gap-3">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="flex-1 px-4 text-sm uppercase py-2.5 border border-gray-300 rounded-md text-gray-600 font-semibold hover:bg-gray-50 transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex-1 px-4 py-2.5 uppercase text-sm bg-[#0B2A52] text-white rounded-md font-semibold hover:bg-[#0B2A52]/90 transition-colors disabled:opacity-70 flex justify-center items-center gap-2"
                >
                  {isSubmitting ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    "Create Admin"
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* --- Custom Warning / Delete Confirmation Modal --- */}
      {deleteModal.isOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in fade-in zoom-in duration-200">
            <div className="p-8 text-center">
              <div className="mx-auto w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-500 mb-4">
                <AlertTriangle size={32} />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">
                Are you sure?
              </h3>
              <p className="text-gray-500 text-sm">
                You are about to remove this admin. This action will revoke
                their access immediately and cannot be undone.
              </p>
            </div>
            <div className="flex border-t">
              <button
                onClick={() => setDeleteModal({ isOpen: false, adminId: null })}
                className="flex-1 py-4 text-sm font-semibold text-gray-600 hover:bg-gray-50 border-r transition-colors"
              >
                No, Keep it
              </button>
              <button
                onClick={handleConfirmDelete}
                className="flex-1 py-4 text-sm font-bold text-red-600 hover:bg-red-50 transition-colors"
              >
                Yes, Remove
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Admin_handle;
