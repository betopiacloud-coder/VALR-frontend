// import { useState } from "react";
// import { Search } from "lucide-react";
// import { VscFilePdf } from "react-icons/vsc";
// import { Toaster } from "sonner";
// import { useGetDocumentsQuery } from "../../redux/features/baseApi";
// import { FaRegEye } from "react-icons/fa";

// export default function Document() {
//   const [searchTerm, setSearchTerm] = useState("");
//   const [selectedDocument, setSelectedDocument] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [isActionTaken, setIsActionTaken] = useState(false);
//   const { data: allDocuments, isLoading } = useGetDocumentsQuery();

//   const baseURL = "http://10.10.13.73:5000";

//   console.log("documents", allDocuments);

//   const filteredDocuments = allDocuments?.filter(
//     (doc) =>
//       doc.document_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       doc.user_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       doc.user_email?.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   const openModal = (doc) => {
//     setSelectedDocument(doc);
//     setIsActionTaken(doc?.status === "Approved" || doc?.status === "Rejected");
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setSelectedDocument(null);
//     setIsActionTaken(false);
//   };

//   const getFileName = (filePath) => {
//     if (!filePath) return "Unknown File";
//     const fileName = filePath.split("/").pop();
//     const nameWithoutTimestamp = fileName.replace(/^\d{8}_\d{6}_/, "");
//     return nameWithoutTimestamp.replace(/\.pdf$/, "");
//   };

//   return (
//     <div className="bg-gray-50 min-h-screen">
//       <Toaster position="top-right" richColors className="z-[1000]" />
//       <div className="flex justify-between items-center mb-6">
//         <div className="flex items-center space-x-4">
//           <div className="relative">
//             <input
//               type="text"
//               placeholder="Search"
//               className="input input-bordered pl-10 w-64 dark:bg-white dark:border dark:border-black"
//               value={searchTerm}
//               onChange={(e) => setSearchTerm(e.target.value)}
//             />
//             <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
//           </div>
//         </div>
//       </div>

//       <div className="overflow-x-auto">
//         {isLoading ? (
//           <div className="flex justify-center items-center h-64 z-50">
//             <span className="loading loading-bars loading-xl"></span>
//           </div>
//         ) : !allDocuments || allDocuments.length === 0 ? (
//           <div className="text-center text-gray-500">No documents found.</div>
//         ) : (
//           <table className="table w-full">
//             <thead>
//               <tr className="bg-[#0A3161] text-white">
//                 <th className="py-3 px-4">Document</th>
//                 <th className="py-3 px-4">Uploaded By</th>
//                 <th className="py-3 px-4">Upload Date</th>
//                 <th className="py-3 px-4">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {filteredDocuments.map((doc) => (
//                 <tr key={doc.id} className="border-b dark:text-gray-900">
//                   <td className="py-3 px-4 flex items-center gap-2">
//                     <VscFilePdf size={20} />
//                     {doc.document_name || "N/A"}
//                   </td>
//                   <td className="py-3 px-4">
//                     <div>
//                       <p className="font-medium">{doc.user_name || "N/A"}</p>
//                       <p className="text-sm text-gray-500">
//                         {doc.user_email || "N/A"}
//                       </p>
//                     </div>
//                   </td>
//                   <td className="py-3 px-4">
//                     {doc?.created_at
//                       ? new Date(doc.created_at).toLocaleString("en-US", {
//                           year: "numeric",
//                           month: "long",
//                           day: "numeric",
//                         })
//                       : "N/A"}
//                   </td>
//                   <td className="py-3 px-4">
//                     <button
//                       className=" dark:bg-white"
//                       onClick={() => openModal(doc)}
//                     >
//                       <FaRegEye className="h-5 w-5 text-[#0A3161] " />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         )}
//       </div>

//       {/* Modal */}
//       {isModalOpen && selectedDocument && (
//         <div className="modal modal-open backdrop-blur-[2px]">
//           <div className="modal-box bg-[#002b5c] text-white max-w-3xl p-8 rounded-xl shadow-2xl">
//             <h3 className="text-2xl font-bold mb-6 text-center">
//               Document Details
//             </h3>
//             <div className="grid grid-cols-2 gap-4">
//               <div className="flex flex-col">
//                 <span className="font-semibold text-white/80">
//                   Document ID:
//                 </span>
//                 <span>{selectedDocument.id || "N/A"}</span>
//               </div>
//               <div className="flex flex-col">
//                 <span className="font-semibold text-white/80">
//                   Uploaded By:
//                 </span>
//                 <span>{selectedDocument.user_name || "N/A"}</span>
//               </div>
//               <div className="flex flex-col">
//                 <span className="font-semibold text-white/80">Email:</span>
//                 <span>{selectedDocument.user_email || "N/A"}</span>
//               </div>
//               <div className="flex flex-col">
//                 <span className="font-semibold text-white/80">
//                   Document Name:
//                 </span>
//                 <span>{selectedDocument.document_name || "N/A"}</span>
//               </div>
//               <div className="flex flex-col">
//                 <span className="font-semibold text-white/80">
//                   Document Type:
//                 </span>
//                 <span>{selectedDocument.document_type || "N/A"}</span>
//               </div>
//             </div>
//             <div className="modal-action mt-6 w-full flex justify-end gap-4">
//               <button
//                 className="btn btn-outline text-white hover:bg-white/10 px-6 py-2"
//                 onClick={closeModal}
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

// import { useState } from "react";
// import { Search } from "lucide-react";
// import { VscFilePdf } from "react-icons/vsc";
// import { Toaster } from "sonner";
// import { useGetDocumentsQuery } from "../../redux/features/baseApi";
// import { FaRegEye } from "react-icons/fa";
// import Pagination from "../../Layout/Pagination/Pagination";

// export default function Document() {
//   const baseApi = "http://10.10.13.73:5000";
//   const [searchTerm, setSearchTerm] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [selectedDocument, setSelectedDocument] = useState(null);
//   const [isModalOpen, setIsModalOpen] = useState(false);

//   const { data: allDocuments = [], isLoading } = useGetDocumentsQuery();

//   console.log(allDocuments, "all document");
//   const itemsPerPage = 10;

//   // Filter Logic
//   const filteredDocuments =
//     allDocuments?.filter(
//       (doc) =>
//         doc.document_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         doc.user_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
//         doc.user_email?.toLowerCase().includes(searchTerm.toLowerCase())
//     ) || [];

//   // Pagination Logic
//   const totalPages = Math.ceil(filteredDocuments.length / itemsPerPage);
//   const paginatedDocs = filteredDocuments.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   const handlePageChange = (page) => {
//     setCurrentPage(page);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const openModal = (doc) => {
//     setSelectedDocument(doc);
//     setIsModalOpen(true);
//   };

//   const closeModal = () => {
//     setIsModalOpen(false);
//     setSelectedDocument(null);
//   };

//   return (
//     <div className="bg-gray-50 min-h-screen p-4">
//       <Toaster position="top-right" richColors className="z-[1000]" />

//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold text-gray-800">
//           Document Management
//         </h1>
//         <div className="relative">
//           <input
//             type="text"
//             placeholder="Search documents..."
//             className="input input-bordered pl-10 w-64 bg-white border-gray-300 focus:border-[#14b8a6]"
//             value={searchTerm}
//             onChange={(e) => {
//               setSearchTerm(e.target.value);
//               setCurrentPage(1); // Reset to page 1 on search
//             }}
//           />
//           <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
//         </div>
//       </div>

//       <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
//         <div className="overflow-x-auto">
//           <table className="table w-full">
//             <thead>
//               <tr className="bg-[#0A3161] text-white">
//                 <th className="py-4 px-6 text-left">Document</th>
//                 <th className="py-4 px-6 text-left">Uploaded By</th>
//                 <th className="py-4 px-6 text-left">Upload Date</th>
//                 <th className="py-4 px-6 text-center">Action</th>
//               </tr>
//             </thead>
//             <tbody>
//               {isLoading ? (
//                 <tr>
//                   <td colSpan={4} className="py-10 text-center">
//                     <span className="loading loading-bars loading-lg text-[#0A3161]"></span>
//                   </td>
//                 </tr>
//               ) : paginatedDocs.length > 0 ? (
//                 paginatedDocs.map((doc) => (
//                   <tr
//                     key={doc.id}
//                     className="border-b hover:bg-gray-50 transition-colors"
//                   >
//                     <td className="py-4 px-6 flex items-center gap-2">
//                       <VscFilePdf size={22} className="text-red-500" />
//                       <span className="font-medium text-gray-700">
//                         {doc.document_name || "N/A"}
//                       </span>
//                     </td>
//                     <td className="py-4 px-6">
//                       <div>
//                         <p className="font-semibold text-gray-800">
//                           {doc.user_name || "N/A"}
//                         </p>
//                         <p className="text-sm text-gray-500">
//                           {doc.user_email || "N/A"}
//                         </p>
//                       </div>
//                     </td>
//                     <td className="py-4 px-6 text-gray-600">
//                       {doc?.created_at
//                         ? new Date(doc.created_at).toLocaleDateString("en-US", {
//                             year: "numeric",
//                             month: "long",
//                             day: "numeric",
//                           })
//                         : "N/A"}
//                     </td>
//                     <td className="py-4 px-6 text-center">
//                       <button
//                         onClick={() => openModal(doc)}
//                         className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//                       >
//                         <FaRegEye className="h-5 w-5 text-[#0A3161]" />
//                       </button>
//                     </td>
//                   </tr>
//                 ))
//               ) : (
//                 <tr>
//                   <td colSpan={4} className="py-10 text-center text-gray-500">
//                     No documents found.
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

//       {/* Modal Details */}
//       {isModalOpen && selectedDocument && (
//         <div className="modal modal-open backdrop-blur-sm">
//           <div className="modal-box bg-[#002b5c] text-white max-w-2xl">
//             <h3 className="text-2xl font-bold mb-6 text-center">
//               Document Details
//             </h3>
//             <div className="grid grid-cols-2 gap-6">
//               <div>
//                 <p className="text-white/60 text-sm">Document ID</p>
//                 <p className="font-medium">{selectedDocument.id}</p>
//               </div>
//               <div>
//                 <p className="text-white/60 text-sm">Uploaded By</p>
//                 <p className="font-medium">{selectedDocument.user_name}</p>
//               </div>
//               <div>
//                 <p className="text-white/60 text-sm">Email</p>
//                 <p className="font-medium">{selectedDocument.user_email}</p>
//               </div>
//               <div>
//                 <p className="text-white/60 text-sm">Document Type</p>
//                 <p className="font-medium">
//                   {selectedDocument.document_type || "N/A"}
//                 </p>
//               </div>
//             </div>
//             <div className="modal-action">
//               <button
//                 className="btn btn-outline text-white hover:bg-white/20 border-white"
//                 onClick={closeModal}
//               >
//                 Close
//               </button>
//             </div>
//           </div>
//         </div>
//       )}
//     </div>
//   );
// }

import { useState } from "react";
import { Search } from "lucide-react";
import { VscFilePdf } from "react-icons/vsc";
import { Toaster } from "sonner";
import { useGetDocumentsQuery } from "../../redux/features/baseApi";
import { FaRegEye } from "react-icons/fa";
import Pagination from "../../Layout/Pagination/Pagination";

export default function Document() {
  const baseApi = "http://10.10.13.73:5000";
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedDocument, setSelectedDocument] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: allDocuments = [], isLoading } = useGetDocumentsQuery();

  console.log(allDocuments, "all document");
  const itemsPerPage = 10;

  const filteredDocuments =
    allDocuments?.filter(
      (doc) =>
        doc.document_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.user_name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
        doc.user_email?.toLowerCase().includes(searchTerm.toLowerCase())
    ) || [];

  const totalPages = Math.ceil(filteredDocuments.length / itemsPerPage);
  const paginatedDocs = filteredDocuments.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openModal = (doc) => {
    setSelectedDocument(doc);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedDocument(null);
  };

  const openPDF = (fileUrl) => {
    if (fileUrl) {
      const fullUrl = `${baseApi}${fileUrl}`;
      window.open(fullUrl, "_blank");
    }
  };

  const getFileUrls = (doc) => {
    if (!doc.file_url) return [];
    return Array.isArray(doc.file_url) ? doc.file_url : [doc.file_url];
  };

  const getFileName = (url) => {
    if (!url) return "Document";
    const fileName = url.split("/").pop();
    return fileName.replace(/\.[^/.]+$/, "");
  };

  return (
    <div className="bg-gray-50 min-h-screen p-4">
      <Toaster position="top-right" richColors className="z-[1000]" />

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">
          Document Management
        </h1>
        <div className="relative">
          <input
            type="text"
            placeholder="Search documents..."
            className="input input-bordered pl-10 w-64 bg-white border-gray-300 focus:border-[#14b8a6]"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
        </div>
      </div>

      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="table w-full">
            <thead>
              <tr className="bg-[#0A3161] text-white">
                <th className="py-4 px-6 text-left">Document</th>
                <th className="py-4 px-6 text-left">Uploaded By</th>
                <th className="py-4 px-6 text-left">Upload Date</th>
                <th className="py-4 px-6 text-center">Action</th>
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan={4} className="py-10 text-center">
                    <span className="loading loading-bars loading-lg text-[#0A3161]"></span>
                  </td>
                </tr>
              ) : paginatedDocs.length > 0 ? (
                paginatedDocs?.reverse()?.map((doc) => {
                  const fileUrls = getFileUrls(doc);
                  return (
                    <tr
                      key={doc.id}
                      className="border-b hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-4 px-6">
                        <div className="flex flex-col gap-1">
                          <span className="font-medium text-gray-800">
                            {doc.document_name || "N/A"}
                          </span>
                          <div className="flex flex-wrap gap-2 mt-1">
                            {fileUrls.map((url, index) => (
                              <button
                                key={index}
                                onClick={() => openPDF(url)}
                                className="flex items-center gap-1 text-xs bg-red-50 text-red-600 px-2 py-1 rounded hover:bg-red-100 transition-colors"
                                title="Click to open PDF"
                              >
                                <VscFilePdf size={14} />
                                <span>
                                  PDF{" "}
                                  {fileUrls.length > 1 ? `${index + 1}` : ""}
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div>
                          <p className="font-semibold text-gray-800">
                            {doc.user_name || "N/A"}
                          </p>
                          <p className="text-sm text-gray-500">
                            {doc.user_email || "N/A"}
                          </p>
                        </div>
                      </td>
                      <td className="py-4 px-6 text-gray-600">
                        {doc?.created_at
                          ? new Date(doc.created_at).toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "long",
                                day: "numeric",
                              }
                            )
                          : "N/A"}
                      </td>
                      <td className="py-4 px-6 text-center">
                        <button
                          onClick={() => openModal(doc)}
                          className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                          title="View Details"
                        >
                          <FaRegEye className="h-5 w-5 text-[#0A3161]" />
                        </button>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={4} className="py-10 text-center text-gray-500">
                    No documents found.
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

      {isModalOpen && selectedDocument && (
        <div className="modal modal-open backdrop-blur-sm">
          <div className="modal-box bg-[#002b5c] text-white max-w-2xl">
            <h3 className="text-2xl font-bold mb-6 text-center">
              Document Details
            </h3>
            <div className="grid grid-cols-2 gap-6">
              <div>
                <p className="text-white/60 text-sm">Document ID</p>
                <p className="font-medium">{selectedDocument.id}</p>
              </div>
              <div>
                <p className="text-white/60 text-sm">Uploaded By</p>
                <p className="font-medium">{selectedDocument.user_name}</p>
              </div>
              <div>
                <p className="text-white/60 text-sm">Email</p>
                <p className="font-medium">{selectedDocument.user_email}</p>
              </div>
              <div>
                <p className="text-white/60 text-sm">Document Type</p>
                <p className="font-medium">
                  {selectedDocument.document_type || "N/A"}
                </p>
              </div>
              <div className="col-span-2">
                <p className="text-white/60 text-sm mb-3">Document Files</p>
                <div className="flex flex-wrap gap-2">
                  {getFileUrls(selectedDocument).map((url, index) => (
                    <button
                      key={index}
                      onClick={() => openPDF(url)}
                      className="btn btn-sm bg-white text-[#002b5c] hover:bg-gray-100 border-none"
                    >
                      <VscFilePdf size={18} />
                      Open PDF{" "}
                      {getFileUrls(selectedDocument).length > 1
                        ? `${index + 1}`
                        : ""}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            <div className="modal-action">
              <button
                className="btn btn-outline text-white hover:bg-white/20 border-white"
                onClick={closeModal}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
