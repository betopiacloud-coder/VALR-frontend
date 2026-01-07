// import { useState } from "react";
// import { Search } from "lucide-react";
// import {
//   useApprovedFormMutation,
//   useGetFormsQuery,
//   useRejectFormMutation,
// } from "../../redux/features/baseApi";
// import { FaRegEye } from "react-icons/fa";
// import { toast, Toaster } from "sonner";
// import Pagination from "../../Layout/Pagination/Pagination";

// export default function FormView() {
//   const [search, setSearch] = useState("");
//   const [currentPage, setCurrentPage] = useState(1);
//   const [selected, setSelected] = useState(null);
//   const [pdfUrl, setPdfUrl] = useState(null);
//   const itemsPerPage = 10;

//   const { data: forms = [], isLoading } = useGetFormsQuery();
//   const [approve, { isLoading: approving }] = useApprovedFormMutation();
//   const [reject, { isLoading: rejecting }] = useRejectFormMutation();

//   const baseURL = "http://10.10.13.73:5000";

//   // Filtering Logic
//   const filtered =
//     forms?.filter(
//       (f) =>
//         f?.user?.user_profile?.name
//           ?.toLowerCase()
//           .includes(search.toLowerCase()) ||
//         f?.user?.email?.toLowerCase().includes(search.toLowerCase())
//     ) || [];

//   // Pagination Calculation
//   const totalPages = Math.ceil(filtered.length / itemsPerPage);
//   const paginated = filtered.slice(
//     (currentPage - 1) * itemsPerPage,
//     currentPage * itemsPerPage
//   );

//   const handlePageChange = (page) => {
//     setCurrentPage(page);
//     window.scrollTo({ top: 0, behavior: "smooth" });
//   };

//   const openDialog = (submission) => {
//     setSelected(submission);
//     document.getElementById("modal")?.showModal();
//   };

//   const closeDialog = () => {
//     setSelected(null);
//     document.getElementById("modal")?.close();
//   };

//   const openPdfViewer = (url) => {
//     setPdfUrl(url);
//     document.getElementById("pdf-modal")?.showModal();
//   };

//   const closePdfViewer = () => {
//     setPdfUrl(null);
//     document.getElementById("pdf-modal")?.close();
//   };

//   const handleApprove = async (id) => {
//     try {
//       await approve({ status: "approved", id }).unwrap();
//       toast.success("Approved");
//       setSelected((prev) => ({ ...prev, status: "approved" }));
//     } catch {
//       toast.error("Failed to approve");
//     }
//   };

//   const handleReject = async (id) => {
//     try {
//       await reject({ status: "rejected", id }).unwrap();
//       toast.success("Rejected");
//       setSelected((prev) => ({ ...prev, status: "rejected" }));
//     } catch {
//       toast.error("Failed to reject");
//     }
//   };

//   const getFileName = (path) =>
//     path
//       ?.split("/")
//       .pop()
//       ?.replace(/^\d{8}_\d{6}_/, "")
//       .replace(/\.pdf$/, "") || "Unknown";

//   const formatDate = (date) =>
//     date
//       ? new Date(date).toLocaleDateString("en-US", {
//           year: "numeric",
//           month: "long",
//           day: "numeric",
//         })
//       : "N/A";

//   return (
//     <div className="bg-gray-50 min-h-screen p-4">
//       <Toaster position="top-right" richColors />

//       <div className="flex justify-between items-center mb-6">
//         <h1 className="text-2xl font-bold text-gray-800">Form Submissions</h1>
//         <div className="relative">
//           <input
//             type="text"
//             placeholder="Search name or email..."
//             className="input input-bordered pl-10 w-64 bg-white dark:bg-gray-200 dark:text-gray-800"
//             value={search}
//             onChange={(e) => {
//               setSearch(e.target.value);
//               setCurrentPage(1);
//             }}
//           />
//           <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
//         </div>
//       </div>

//       {isLoading ? (
//         <div className="flex justify-center items-center h-64">
//           <span className="loading loading-bars loading-xl"></span>
//         </div>
//       ) : !filtered.length ? (
//         <div className="text-center text-gray-500 py-8">
//           No submissions found
//         </div>
//       ) : (
//         <>
//           <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
//             <div className="overflow-x-auto">
//               <table className="table w-full">
//                 <thead>
//                   <tr className="bg-[#0A3161] text-white">
//                     <th className="py-4 px-6 text-left">Name</th>
//                     <th className="py-4 px-6 text-left">Email</th>
//                     <th className="py-4 px-6 text-left">Status</th>
//                     <th className="py-4 px-6 text-left">Date</th>
//                     <th className="py-4 px-6 text-center">Action</th>
//                   </tr>
//                 </thead>
//                 <tbody>
//                   {paginated.map((sub) => (
//                     <tr
//                       key={sub.id}
//                       className="border-b dark:text-gray-900 hover:bg-gray-50 transition-colors"
//                     >
//                       <td className="py-4 px-6">
//                         {sub?.user?.user_profile?.name || "N/A"}
//                       </td>
//                       <td className="py-4 px-6">{sub?.user?.email || "N/A"}</td>
//                       <td className="py-4 px-6">
//                         <span
//                           className={`badge border-gray-100 shadow-sm ${
//                             sub?.status === "approved"
//                               ? "bg-green-500 text-white"
//                               : sub?.status === "rejected"
//                                 ? "bg-red-500 text-white"
//                                 : "bg-yellow-500 text-white"
//                           }`}
//                         >
//                           {sub?.status || "pending"}
//                         </span>
//                       </td>
//                       <td className="py-4 px-6">
//                         {formatDate(sub?.submission_date)}
//                       </td>
//                       <td className="py-4 px-6 text-center space-x-2">
//                         <button
//                           onClick={() => openDialog(sub)}
//                           className="p-2 hover:bg-gray-100 rounded-full transition-colors inline-block"
//                         >
//                           <FaRegEye className="h-5 w-5 text-[#0A3161]" />
//                         </button>
//                       </td>
//                     </tr>
//                   ))}
//                 </tbody>
//               </table>
//             </div>
//           </div>

//           <Pagination
//             currentPage={currentPage}
//             totalPages={totalPages}
//             onPageChange={handlePageChange}
//           />
//         </>
//       )}

//       <dialog id="modal" className="modal">
//         <div className="modal-box bg-[#002b5c] text-white max-w-2xl rounded-xl">
//           <h3 className="text-2xl font-bold mb-6">Submission Details</h3>
//           {selected ? (
//             <div className="space-y-4">
//               <div className="grid grid-cols-2 gap-4">
//                 <div>
//                   <p className="text-white/60 text-sm">ID</p>
//                   <p>{selected?.id || "N/A"}</p>
//                 </div>
//                 <div>
//                   <p className="text-white/60 text-sm">Name</p>
//                   <p>{selected?.user?.user_profile?.name || "N/A"}</p>
//                 </div>
//                 <div>
//                   <p className="text-white/60 text-sm">Email</p>
//                   <p>{selected?.user?.email || "N/A"}</p>
//                 </div>
//                 <div>
//                   <p className="text-white/60 text-sm">Status</p>
//                   <span
//                     className={`badge ${
//                       selected?.status === "approved"
//                         ? "bg-green-500"
//                         : selected?.status === "rejected"
//                           ? "bg-red-500"
//                           : "bg-yellow-500"
//                     } text-white`}
//                   >
//                     {selected?.status || "pending"}
//                   </span>
//                 </div>
//                 <div className="col-span-2">
//                   <p className="text-white/60 text-sm">Submitted</p>
//                   <p>
//                     {selected?.submission_date
//                       ? new Date(selected.submission_date).toLocaleString(
//                           "en-US",
//                           {
//                             year: "numeric",
//                             month: "long",
//                             day: "numeric",
//                             hour: "2-digit",
//                             minute: "2-digit",
//                           }
//                         )
//                       : "N/A"}
//                   </p>
//                 </div>
//               </div>
//               <div>
//                 <p className="text-white/60 text-sm mb-2">Documents</p>
//                 {selected?.documents?.length ? (
//                   <ul className="space-y-2">
//                     {selected.documents.map((doc) => (
//                       <li
//                         key={doc.id}
//                         className="flex items-center justify-between bg-white/10 p-3 rounded-lg border border-white/5"
//                       >
//                         <div>
//                           <span className="font-medium">
//                             {doc.document_type.toUpperCase()}:
//                           </span>{" "}
//                           <span className="text-blue-300">
//                             {getFileName(doc.file)}
//                           </span>
//                         </div>
//                         <button
//                           onClick={() => openPdfViewer(`${baseURL}${doc.file}`)}
//                           className="btn btn-sm bg-blue-500 hover:bg-blue-600 text-white border-0"
//                         >
//                           View PDF
//                         </button>
//                       </li>
//                     ))}
//                   </ul>
//                 ) : (
//                   <p className="text-white/60 italic">No documents available</p>
//                 )}
//               </div>
//             </div>
//           ) : (
//             <p className="text-center">No data</p>
//           )}
//           <div className="flex justify-end gap-3 mt-8">
//             <button className="btn btn-ghost" onClick={closeDialog}>
//               Close
//             </button>
//             <button
//               onClick={() => handleApprove(selected?.id)}
//               className="btn bg-green-500 hover:bg-green-600 text-white border-0 px-6"
//               disabled={
//                 selected?.status !== "pending" || approving || rejecting
//               }
//             >
//               {approving ? "..." : "Accept"}
//             </button>
//             <button
//               onClick={() => handleReject(selected?.id)}
//               className="btn bg-red-500 hover:bg-red-600 text-white border-0 px-6"
//               disabled={
//                 selected?.status !== "pending" || approving || rejecting
//               }
//             >
//               {rejecting ? "..." : "Reject"}
//             </button>
//           </div>
//         </div>
//       </dialog>

//       {/* PDF Viewer Modal */}
//       <dialog id="pdf-modal" className="modal">
//         <div className="modal-box max-w-6xl w-full h-[90vh] p-0 rounded-xl overflow-hidden">
//           <div className="bg-[#002b5c] p-4 flex justify-between items-center">
//             <h3 className="text-xl font-bold text-white">
//               PDF Viewer - {pdfUrl ? getFileName(pdfUrl) : ""}
//             </h3>
//             <button
//               onClick={closePdfViewer}
//               className="btn btn-sm btn-circle btn-ghost text-white hover:bg-white/20 font-bold"
//             >
//               ✕
//             </button>
//           </div>
//           <div
//             className="w-full bg-gray-100"
//             style={{ height: "calc(90vh - 64px)" }}
//           >
//             {pdfUrl && (
//               <iframe
//                 src={`${pdfUrl}#toolbar=1&navpanes=1&scrollbar=1`}
//                 className="w-full h-full border-0"
//                 title="PDF Viewer"
//               />
//             )}
//           </div>
//         </div>
//       </dialog>
//     </div>
//   );
// }
import { useState } from "react";
import { Search, Download, Loader2 } from "lucide-react"; // Added Loader2
import JSZip from "jszip"; // New Import
import { saveAs } from "file-saver"; // New Import
import {
  useApprovedFormMutation,
  useGetFormsQuery,
  useRejectFormMutation,
} from "../../redux/features/baseApi";
import { FaRegEye } from "react-icons/fa";
import { toast, Toaster } from "sonner";
import Pagination from "../../Layout/Pagination/Pagination";

export default function FormView() {
  const [search, setSearch] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const [pdfUrl, setPdfUrl] = useState(null);
  const [isZipping, setIsZipping] = useState(false); // Added state
  const itemsPerPage = 10;

  const { data: forms = [], isLoading } = useGetFormsQuery();
  console.log(forms);
  const [approve, { isLoading: approving }] = useApprovedFormMutation();
  const [reject, { isLoading: rejecting }] = useRejectFormMutation();

  const baseURL = "http://10.10.13.73:5000";

  // Filtering Logic
  const filtered =
    forms?.filter(
      (f) =>
        f?.user?.user_profile?.name
          ?.toLowerCase()
          .includes(search.toLowerCase()) ||
        f?.user?.email?.toLowerCase().includes(search.toLowerCase())
    ) || [];

  // Pagination Calculation
  const totalPages = Math.ceil(filtered.length / itemsPerPage);
  const paginated = filtered.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const openDialog = (submission) => {
    setSelected(submission);
    document.getElementById("modal")?.showModal();
  };

  const closeDialog = () => {
    setSelected(null);
    document.getElementById("modal")?.close();
  };

  const openPdfViewer = (url) => {
    setPdfUrl(url);
    document.getElementById("pdf-modal")?.showModal();
  };

  const closePdfViewer = () => {
    setPdfUrl(null);
    document.getElementById("pdf-modal")?.close();
  };

  const handleApprove = async (id) => {
    try {
      await approve({ status: "approved", id }).unwrap();
      toast.success("Approved");
      setSelected((prev) => ({ ...prev, status: "approved" }));
    } catch {
      toast.error("Failed to approve");
    }
  };

  const handleReject = async (id) => {
    try {
      await reject({ status: "rejected", id }).unwrap();
      toast.success("Rejected");
      setSelected((prev) => ({ ...prev, status: "rejected" }));
    } catch {
      toast.error("Failed to reject");
    }
  };

  // --- UPDATED DOWNLOAD LOGIC (MODIFIED) ---
  const handleDownloadAll = async () => {
    if (!selected?.documents || selected.documents.length === 0) {
      toast.error("No documents to download");
      return;
    }

    setIsZipping(true);
    const zip = new JSZip();
    toast.info("Preparing ZIP file...");

    try {
      for (let i = 0; i < selected.documents.length; i++) {
        const doc = selected.documents[i];
        const fullUrl = `${baseURL}${doc.file}`;
        const fileName = `${doc.document_type}_${getFileName(doc.file)}.pdf`;

        try {
          // Fetch file data with no-cors mode for cross-origin
          const response = await fetch(fullUrl, {
            method: "GET",
            credentials: "include",
          });

          if (!response.ok) {
            console.warn(`Failed to fetch ${fullUrl}:`, response.status);
            toast.warning(`Skipped: ${fileName} (HTTP ${response.status})`);
            continue;
          }

          const blob = await response.blob();
          zip.file(fileName, blob);
          toast.info(`Downloaded ${i + 1}/${selected.documents.length}`);
        } catch (docError) {
          console.warn(`Error downloading ${fullUrl}:`, docError);
          toast.warning(`Could not download: ${fileName}`);
        }
      }

      if (zip.file(/.*/).length === 0) {
        toast.error("No files were downloaded successfully");
        setIsZipping(false);
        return;
      }

      // Generate and save
      const content = await zip.generateAsync({ type: "blob" });
      saveAs(
        content,
        `Documents_${selected.user?.user_profile?.name || "User"}_${new Date().getTime()}.zip`
      );
      toast.success("✓ Download completed!");
    } catch (error) {
      console.error("Download error:", error);
      toast.error("Failed to download. Please try again or contact support.");
    } finally {
      setIsZipping(false);
    }
  };
  // ---------------------------

  const getFileName = (path) =>
    path
      ?.split("/")
      .pop()
      ?.replace(/^\d{8}_\d{6}_/, "")
      .replace(/\.pdf$/, "") || "Unknown";

  const formatDate = (date) =>
    date
      ? new Date(date).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      : "N/A";

  return (
    <div className="bg-gray-50 min-h-screen p-4">
      <Toaster position="bottom-right" richColors className="z-99" />

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold text-gray-800">Form Submissions</h1>
        <div className="relative">
          <input
            type="text"
            placeholder="Search name or email..."
            className="input input-bordered pl-10 w-64 bg-white dark:bg-gray-200 dark:text-gray-800"
            value={search}
            onChange={(e) => {
              setSearch(e.target.value);
              setCurrentPage(1);
            }}
          />
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
        </div>
      </div>

      {isLoading ? (
        <div className="flex justify-center items-center h-64">
          <span className="loading loading-bars loading-xl"></span>
        </div>
      ) : !filtered.length ? (
        <div className="text-center text-gray-500 py-8">
          No submissions found
        </div>
      ) : (
        <>
          <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
            <div className="overflow-x-auto">
              <table className="table w-full">
                <thead>
                  <tr className="bg-[#0A3161] text-white">
                    <th className="py-4 px-6 text-left">Name</th>
                    <th className="py-4 px-6 text-left">Email</th>
                    <th className="py-4 px-6 text-left">Status</th>
                    <th className="py-4 px-6 text-left">Date</th>
                    <th className="py-4 px-6 text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {paginated.map((sub) => (
                    <tr
                      key={sub.id}
                      className="border-b dark:text-gray-900 hover:bg-gray-50 transition-colors"
                    >
                      <td className="py-4 px-6">
                        {sub?.user?.user_profile?.name || "N/A"}
                      </td>
                      <td className="py-4 px-6">{sub?.user?.email || "N/A"}</td>
                      <td className="py-4 px-6">
                        <span
                          className={`badge border-gray-100 shadow-sm ${
                            sub?.status === "approved"
                              ? "bg-green-500 text-white"
                              : sub?.status === "rejected"
                                ? "bg-red-500 text-white"
                                : "bg-yellow-500 text-white"
                          }`}
                        >
                          {sub?.status || "pending"}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        {formatDate(sub?.submission_date)}
                      </td>
                      <td className="py-4 px-6 text-center space-x-2">
                        <button
                          onClick={() => openDialog(sub)}
                          className="p-2 hover:bg-gray-100 rounded-full transition-colors inline-block"
                        >
                          <FaRegEye className="h-5 w-5 text-[#0A3161]" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={handlePageChange}
          />
        </>
      )}

      <dialog id="modal" className="modal">
        <div className="modal-box bg-[#002b5c] text-white max-w-2xl rounded-xl">
          <h3 className="text-2xl font-bold mb-6">Submission Details</h3>
          {selected ? (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-white/60 text-sm">ID</p>
                  <p>{selected?.id || "N/A"}</p>
                </div>
                <div>
                  <p className="text-white/60 text-sm">Name</p>
                  <p>{selected?.user?.user_profile?.name || "N/A"}</p>
                </div>
                <div>
                  <p className="text-white/60 text-sm">Email</p>
                  <p>{selected?.user?.email || "N/A"}</p>
                </div>
                <div>
                  <p className="text-white/60 text-sm">Status</p>
                  <span
                    className={`badge ${
                      selected?.status === "approved"
                        ? "bg-green-500"
                        : selected?.status === "rejected"
                          ? "bg-red-500"
                          : "bg-yellow-500"
                    } text-white`}
                  >
                    {selected?.status || "pending"}
                  </span>
                </div>
                <div className="col-span-2">
                  <p className="text-white/60 text-sm">Submitted</p>
                  <p>
                    {selected?.submission_date
                      ? new Date(selected.submission_date).toLocaleString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                            hour: "2-digit",
                            minute: "2-digit",
                          }
                        )
                      : "N/A"}
                  </p>
                </div>
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <p className="text-white/60 text-sm">Documents</p>
                  {selected?.documents?.length > 0 && (
                    <button
                      onClick={handleDownloadAll}
                      disabled={isZipping}
                      className="btn btn-xs bg-white/10 hover:bg-white/30 text-white border border-white/20 flex gap-1 items-center"
                    >
                      {isZipping ? (
                        <Loader2 size={14} className="animate-spin" />
                      ) : (
                        <Download size={14} />
                      )}
                      {isZipping ? "Processing..." : "Download All (ZIP)"}
                    </button>
                  )}
                </div>
                {selected?.documents?.length ? (
                  <ul className="space-y-2">
                    {selected.documents.map((doc) => (
                      <li
                        key={doc.id}
                        className="flex items-center justify-between bg-white/10 p-3 rounded-lg border border-white/5"
                      >
                        <div>
                          <span className="font-medium">
                            {doc.document_type.toUpperCase()}:
                          </span>{" "}
                          <span className="text-blue-300">
                            {getFileName(doc.file)}
                          </span>
                        </div>
                        <button
                          onClick={() => openPdfViewer(`${baseURL}${doc.file}`)}
                          className="btn btn-sm bg-blue-500 hover:bg-blue-600 text-white border-0"
                        >
                          View PDF
                        </button>
                      </li>
                    ))}
                  </ul>
                ) : (
                  <p className="text-white/60 italic">No documents available</p>
                )}
              </div>
            </div>
          ) : (
            <p className="text-center">No data</p>
          )}
          <div className="flex justify-end gap-3 mt-8">
            <button className="btn btn-ghost" onClick={closeDialog}>
              Close
            </button>
            <button
              onClick={() => handleApprove(selected?.id)}
              className="btn bg-green-500 hover:bg-green-600 text-white border-0 px-6"
              disabled={
                selected?.status !== "pending" || approving || rejecting
              }
            >
              {approving ? "..." : "Accept"}
            </button>
            <button
              onClick={() => handleReject(selected?.id)}
              className="btn bg-red-500 hover:bg-red-600 text-white border-0 px-6"
              disabled={
                selected?.status !== "pending" || approving || rejecting
              }
            >
              {rejecting ? "..." : "Reject"}
            </button>
          </div>
        </div>
      </dialog>

      {/* PDF Viewer Modal */}
      <dialog id="pdf-modal" className="modal">
        <div className="modal-box max-w-6xl w-full h-[90vh] p-0 rounded-xl overflow-hidden">
          <div className="bg-[#002b5c] p-4 flex justify-between items-center">
            <h3 className="text-xl font-bold text-white">
              PDF Viewer - {pdfUrl ? getFileName(pdfUrl) : ""}
            </h3>
            <button
              onClick={closePdfViewer}
              className="btn btn-sm btn-circle btn-ghost text-white hover:bg-white/20 font-bold"
            >
              ✕
            </button>
          </div>
          <div
            className="w-full bg-gray-100"
            style={{ height: "calc(90vh - 64px)" }}
          >
            {pdfUrl && (
              <iframe
                src={`${pdfUrl}#toolbar=1&navpanes=1&scrollbar=1`}
                className="w-full h-full border-0"
                title="PDF Viewer"
              />
            )}
          </div>
        </div>
      </dialog>
    </div>
  );
}
