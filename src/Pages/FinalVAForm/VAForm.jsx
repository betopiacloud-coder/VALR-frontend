// import { useState, useCallback, memo, useRef } from "react";
// import {
//   useGetPdfsQuery,
//   useDeleteEvidanceMutation,
//   useGetEvidanceDataQuery,
// } from "../../redux/features/baseApi";
// import {
//   FaRegEye,
//   FaTimes,
//   FaPlus,
//   FaTrash,
//   FaFilePdf,
//   FaUserCircle,
//   FaClock,
//   FaChevronRight,
// } from "react-icons/fa";
// import { toast, Toaster } from "sonner";

// const BASE_URL = "http://10.10.13.73:5000";

// const VAForm = memo(() => {
//   const {
//     data: pdfs,
//     isLoading: pdfLoading,
//     refetch: refetchPdfs,
//   } = useGetPdfsQuery();
//   const { data: evidenceList, refetch: refetchEvidence } =
//     useGetEvidanceDataQuery();

//   const [deleteEvidence] = useDeleteEvidanceMutation();

//   const [evidenceFiles, setEvidenceFiles] = useState({});
//   const fileInputRef = useRef(null);
//   const [activePdfId, setActivePdfId] = useState(null);
//   const [isUploading, setIsUploading] = useState(false);

//   const [modalState, setModalState] = useState({
//     isOpen: false,
//     selectedPdf: null,
//   });
//   const [pdfViewerState, setPdfViewerState] = useState({
//     isOpen: false,
//     pdfUrl: null,
//     pdfName: null,
//   });

//   const extractPdfName = (filePath) => {
//     if (!filePath) return "Unnamed File";
//     const fileName = filePath.split("/").pop();
//     const nameParts = fileName.split("_");
//     return nameParts.length > 2
//       ? nameParts
//           .slice(2)
//           .join("_")
//           .replace(/\.[^/.]+$/, "")
//       : fileName.replace(/\.[^/.]+$/, "");
//   };

//   const formatDateTime = (dateString) => {
//     if (!dateString) return "N/A";
//     return new Date(dateString).toLocaleString("en-US", {
//       month: "short",
//       day: "numeric",
//       year: "numeric",
//       hour: "2-digit",
//       minute: "2-digit",
//     });
//   };

//   const handleFileChange = (e, pdfId) => {
//     const files = Array.from(e.target.files);
//     setEvidenceFiles((prev) => ({
//       ...prev,
//       [pdfId]: [...(prev[pdfId] || []), ...files],
//     }));
//     e.target.value = "";
//   };

//   const removeLocalFile = (pdfId, fileIndex) => {
//     setEvidenceFiles((prev) => ({
//       ...prev,
//       [pdfId]: prev[pdfId].filter((_, i) => i !== fileIndex),
//     }));
//   };

//   const handleUploadSubmit = async (pdfId) => {
//     const filesToUpload = evidenceFiles[pdfId];
//     if (!filesToUpload || filesToUpload.length === 0) return;

//     setIsUploading(true);
//     const token = localStorage.getItem("access_token");
//     const formData = new FormData();

//     formData.append("va_form", pdfId);
//     formData.append("hasEvidence", "yes");
//     formData.append("evidenceType", "medical");

//     filesToUpload.forEach((file) => {
//       formData.append("file", file);
//     });

//     try {
//       const response = await fetch(`${BASE_URL}/api/vaform/evidences/`, {
//         method: "POST",
//         headers: {
//           Authorization: `Bearer ${token}`,
//         },
//         body: formData,
//       });

//       if (response.ok) {
//         toast.success("Evidence uploaded successfully!");
//         setEvidenceFiles((prev) => ({ ...prev, [pdfId]: [] }));
//         refetchPdfs();
//         refetchEvidence();
//       } else {
//         toast.error("Upload failed");
//       }
//     } catch (error) {
//       toast.error("Network error. Please try again.");
//     } finally {
//       setIsUploading(false);
//     }
//   };

//   const handleDeleteEvidence = async (evidence_id) => {
//     if (window.confirm("Are you sure you want to delete this evidence file?")) {
//       try {
//         const result = await deleteEvidence(evidence_id).unwrap();
//         console.log(result, "delete result");
//         toast.success("Evidence deleted successfully");
//         refetchEvidence();
//       } catch (err) {
//         console.log(err);
//         toast.error(err?.data?.error || "Delete failed");
//       }
//     }
//   };

//   const openPdfViewer = (fileUrl, fileName) => {
//     const fullUrl = fileUrl.startsWith("http")
//       ? fileUrl
//       : `${BASE_URL}${fileUrl}`;
//     setPdfViewerState({
//       isOpen: true,
//       pdfUrl: fullUrl,
//       pdfName: fileName,
//     });
//   };

//   if (pdfLoading)
//     return (
//       <div className="h-screen flex items-center justify-center font-medium text-slate-400">
//         Loading Dashboard...
//       </div>
//     );

//   return (
//     <div className="min-h-screen py-12 md:pt-40 px-4 md:px-8 bg-[#F9FAFB] text-slate-900">
//       <Toaster richColors position="bottom-right" />

//       <div className="max-w-6xl mx-auto">
//         <header className="mb-10 border-b border-slate-200 pb-6">
//           <h2 className="text-2xl font-bold tracking-tight text-slate-800">
//             VA Form Submissions
//           </h2>
//           <p className="text-slate-500 text-sm mt-1">
//             Review your applications and manage supporting evidence.
//           </p>
//         </header>

//         <div className="space-y-4">
//           {pdfs?.map((pdf) => (
//             <div
//               key={pdf.id}
//               className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
//             >
//               {/* Top Section */}
//               <div className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
//                 <div className="flex gap-4 items-center">
//                   <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
//                     <FaUserCircle size={24} />
//                   </div>
//                   <div>
//                     <h3 className="text-sm font-semibold text-slate-800">
//                       {pdf?.user?.user_profile?.name || "No Name"}
//                     </h3>
//                     <p className="text-xs text-slate-400 font-medium">
//                       {pdf?.user?.email} • ID: #{pdf.id}
//                     </p>
//                   </div>
//                 </div>

//                 <div className="flex items-center gap-3 w-full md:w-auto">
//                   <span
//                     className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
//                       pdf.status === "approved"
//                         ? "bg-emerald-50 text-emerald-600 border-emerald-100"
//                         : "bg-amber-50 text-amber-600 border-amber-100"
//                     }`}
//                   >
//                     {pdf.status}
//                   </span>
//                   <button
//                     onClick={() =>
//                       setModalState({ isOpen: true, selectedPdf: pdf })
//                     }
//                     className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg border border-slate-200 transition-colors"
//                   >
//                     View Main Docs <FaChevronRight size={10} />
//                   </button>
//                 </div>
//               </div>

//               {/* Action/Evidence Section */}
//               <div className="bg-[#FBFCFD] border-t border-slate-100 p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
//                 {/* Evidence Upload */}
//                 <div>
//                   <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
//                     Upload Evidence
//                   </h4>
//                   <div className="flex items-center gap-2">
//                     <button
//                       onClick={() => {
//                         setActivePdfId(pdf.id);
//                         fileInputRef.current.click();
//                       }}
//                       className="flex-1 flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-lg py-3 text-xs font-medium text-slate-500 hover:border-[#0B2A52]/30 hover:text-[#0B2A52] transition-all"
//                     >
//                       <FaPlus size={10} /> Select Files
//                     </button>
//                     {evidenceFiles[pdf.id]?.length > 0 && (
//                       <button
//                         onClick={() => handleUploadSubmit(pdf.id)}
//                         disabled={isUploading}
//                         className="bg-slate-800 text-white px-5 py-3 rounded-lg text-xs font-bold hover:bg-[#0B2A52] disabled:opacity-50 transition-colors"
//                       >
//                         {isUploading ? "..." : "Upload"}
//                       </button>
//                     )}
//                   </div>

//                   {/* Local Selection List */}
//                   {evidenceFiles[pdf.id]?.length > 0 && (
//                     <div className="mt-3 space-y-2">
//                       {evidenceFiles[pdf.id].map((f, i) => (
//                         <div
//                           key={i}
//                           className="flex items-center justify-between bg-white border border-slate-200 px-3 py-2 rounded-md text-[11px] font-medium"
//                         >
//                           <span className="truncate text-slate-600">
//                             {f.name}
//                           </span>
//                           <button
//                             onClick={() => removeLocalFile(pdf.id, i)}
//                             className="text-slate-300 hover:text-rose-500"
//                           >
//                             <FaTimes />
//                           </button>
//                         </div>
//                       ))}
//                     </div>
//                   )}
//                 </div>

//                 {/* Evidence History */}
//                 <div>
//                   <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
//                     Recent Evidence
//                   </h4>
//                   <div className="space-y-2">
//                     {evidenceList
//                       ?.filter(
//                         (ev) =>
//                           ev.va_form === pdf.id || ev.user.id === pdf.user.id
//                       )
//                       .map((ev) => (
//                         <div
//                           key={ev.id}
//                           className="flex items-center justify-between bg-white border border-slate-100 p-3 rounded-lg hover:border-slate-300 transition-colors group"
//                         >
//                           <div className="flex items-center gap-3 overflow-hidden">
//                             <FaFilePdf className="text-rose-400 shrink-0" />
//                             <div className="overflow-hidden">
//                               <p className="text-xs font-semibold text-slate-700 truncate">
//                                 {extractPdfName(ev.file)}
//                               </p>
//                               <p className="text-[10px] text-slate-400 flex items-center gap-1">
//                                 <FaClock size={8} />{" "}
//                                 {formatDateTime(ev.created_at)}
//                               </p>
//                             </div>
//                           </div>
//                           <div className="flex items-center gap-1">
//                             <button
//                               onClick={() => openPdfViewer(ev.file, "Evidence")}
//                               className="p-2 text-slate-300 hover:text-[#0B2A52] transition-colors"
//                             >
//                               <FaRegEye size={14} />
//                             </button>
//                             <button
//                               onClick={() => handleDeleteEvidence(ev.id)}
//                               className="p-2 text-slate-300 hover:text-rose-500 transition-colors"
//                             >
//                               <FaTrash size={12} />
//                             </button>
//                           </div>
//                         </div>
//                       ))}
//                     {evidenceList?.filter((ev) => ev.va_form === pdf.id)
//                       .length === 0 && (
//                       <p className="text-xs text-slate-400 italic py-2">
//                         No evidence documents found.
//                       </p>
//                     )}
//                   </div>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>

//       <input
//         type="file"
//         multiple
//         ref={fileInputRef}
//         className="hidden"
//         onChange={(e) => handleFileChange(e, activePdfId)}
//         accept=".pdf,.jpg,.jpeg,.png"
//       />

//       {/* --- Minimal Modal --- */}
//       {modalState.isOpen && (
//         <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
//           <div className="bg-white w-full max-w-xl rounded-2xl shadow-xl overflow-hidden border border-slate-200">
//             <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
//               <h3 className="font-bold text-slate-800 text-lg">
//                 Main Documents
//               </h3>
//               <button
//                 onClick={() =>
//                   setModalState({ isOpen: false, selectedPdf: null })
//                 }
//                 className="text-slate-400 hover:text-slate-600 transition-colors"
//               >
//                 <FaTimes size={18} />
//               </button>
//             </div>
//             <div className="p-6 max-h-[60vh] overflow-y-auto space-y-3">
//               {modalState.selectedPdf?.documents?.length > 0 ? (
//                 modalState.selectedPdf.documents.map((doc) => (
//                   <div
//                     key={doc.id}
//                     className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-xl group hover:bg-white hover:border-indigo-100 transition-all"
//                   >
//                     <div className="flex items-center gap-4">
//                       <FaFilePdf className="text-rose-500" size={20} />
//                       <div>
//                         <p className="text-xs font-bold text-slate-700">
//                           {extractPdfName(doc.file)}
//                         </p>
//                         <span className="text-[9px] font-bold text-indigo-500 uppercase tracking-tighter">
//                           {doc.document_type || "Standard Form"}
//                         </span>
//                       </div>
//                     </div>
//                     <button
//                       onClick={() =>
//                         openPdfViewer(doc.file, extractPdfName(doc.file))
//                       }
//                       className="p-3 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-indigo-600 transition-all shadow-sm"
//                     >
//                       <FaRegEye size={16} />
//                     </button>
//                   </div>
//                 ))
//               ) : (
//                 <div className="text-center py-8">
//                   <p className="text-sm text-slate-400">
//                     No documents attached.
//                   </p>
//                 </div>
//               )}
//             </div>
//           </div>
//         </div>
//       )}

//       {/* --- Fullscreen Viewer --- */}
//       {pdfViewerState.isOpen && (
//         <div className="fixed inset-0 bg-white z-[120] flex flex-col">
//           <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
//             <h3 className="text-sm font-bold text-slate-800">
//               {pdfViewerState.pdfName}
//             </h3>
//             <button
//               onClick={() => setPdfViewerState({ isOpen: false })}
//               className="text-xs font-bold px-4 py-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-600 hover:text-white transition-all"
//             >
//               CLOSE VIEWER
//             </button>
//           </div>
//           <iframe
//             src={pdfViewerState.pdfUrl}
//             className="flex-1 w-full bg-slate-50 border-none"
//           />
//         </div>
//       )}
//     </div>
//   );
// });

// VAForm.displayName = "VAForm";
// export default VAForm;

import { useState, useCallback, memo, useRef } from "react";
import {
  useGetPdfsQuery,
  useDeleteEvidanceMutation,
  useGetEvidanceDataQuery,
} from "../../redux/features/baseApi";
import {
  FaRegEye,
  FaTimes,
  FaPlus,
  FaTrash,
  FaFilePdf,
  FaUserCircle,
  FaClock,
  FaChevronRight,
  FaExclamationTriangle,
} from "react-icons/fa";
import { toast, Toaster } from "sonner";

const BASE_URL = "http://10.10.13.73:5000";

const VAForm = memo(() => {
  const {
    data: pdfs,
    isLoading: pdfLoading,
    refetch: refetchPdfs,
  } = useGetPdfsQuery();
  const { data: evidenceList, refetch: refetchEvidence } =
    useGetEvidanceDataQuery();

  const [deleteEvidence] = useDeleteEvidanceMutation();

  const [evidenceFiles, setEvidenceFiles] = useState({});
  const fileInputRef = useRef(null);
  const [activePdfId, setActivePdfId] = useState(null);
  const [isUploading, setIsUploading] = useState(false);

  // Modal States
  const [modalState, setModalState] = useState({
    isOpen: false,
    selectedPdf: null,
  });
  const [pdfViewerState, setPdfViewerState] = useState({
    isOpen: false,
    pdfUrl: null,
    pdfName: null,
  });
  const [deleteModal, setDeleteModal] = useState({
    isOpen: false,
    evidenceId: null,
  });

  const extractPdfName = (filePath) => {
    if (!filePath) return "Unnamed File";
    const fileName = filePath.split("/").pop();
    const nameParts = fileName.split("_");
    return nameParts.length > 2
      ? nameParts
          .slice(2)
          .join("_")
          .replace(/\.[^/.]+$/, "")
      : fileName.replace(/\.[^/.]+$/, "");
  };

  const formatDateTime = (dateString) => {
    if (!dateString) return "N/A";
    return new Date(dateString).toLocaleString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  const handleFileChange = (e, pdfId) => {
    const files = Array.from(e.target.files);
    setEvidenceFiles((prev) => ({
      ...prev,
      [pdfId]: [...(prev[pdfId] || []), ...files],
    }));
    e.target.value = "";
  };

  const removeLocalFile = (pdfId, fileIndex) => {
    setEvidenceFiles((prev) => ({
      ...prev,
      [pdfId]: prev[pdfId].filter((_, i) => i !== fileIndex),
    }));
  };

  const handleUploadSubmit = async (pdfId) => {
    const filesToUpload = evidenceFiles[pdfId];
    if (!filesToUpload || filesToUpload.length === 0) return;

    setIsUploading(true);
    const token = localStorage.getItem("access_token");
    const formData = new FormData();

    formData.append("va_form", pdfId);
    formData.append("hasEvidence", "yes");
    formData.append("evidenceType", "medical");

    filesToUpload.forEach((file) => {
      formData.append("file", file);
    });

    try {
      const response = await fetch(`${BASE_URL}/api/vaform/evidences/`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (response.ok) {
        toast.success("Evidence uploaded successfully!");
        setEvidenceFiles((prev) => ({ ...prev, [pdfId]: [] }));
        refetchPdfs();
        refetchEvidence();
      } else {
        toast.error("Upload failed");
      }
    } catch (error) {
      toast.error("Network error. Please try again.");
    } finally {
      setIsUploading(false);
    }
  };

  const confirmDeleteEvidence = async () => {
    const evidence_id = deleteModal.evidenceId;
    if (!evidence_id) return;

    try {
      await deleteEvidence(evidence_id).unwrap();
      toast.success("Evidence deleted successfully");
      refetchEvidence();
    } catch (err) {
      toast.error(err?.data?.error || "Delete failed");
    } finally {
      setDeleteModal({ isOpen: false, evidenceId: null });
    }
  };

  const openPdfViewer = (fileUrl, fileName) => {
    const fullUrl = fileUrl.startsWith("http")
      ? fileUrl
      : `${BASE_URL}${fileUrl}`;
    setPdfViewerState({
      isOpen: true,
      pdfUrl: fullUrl,
      pdfName: fileName,
    });
  };

  if (pdfLoading)
    return (
      <div className="h-screen flex items-center justify-center font-medium text-slate-400 dark:bg-white">
        <span className="loading loading-bars loading-md"></span>
      </div>
    );

  return (
    <div className="min-h-screen py-12 md:pt-40 px-4 md:px-8 bg-[#F9FAFB] text-slate-900">
      <Toaster richColors position="bottom-right" />

      <div className="max-w-6xl mx-auto">
        <header className="mb-10 border-b border-slate-200 pb-6">
          <h2 className="text-2xl font-bold tracking-tight text-slate-800">
            VA Form Submissions
          </h2>
          <p className="text-slate-500 text-sm mt-1">
            Review your applications and manage supporting evidence.
          </p>
        </header>

        <div className="space-y-4">
          {pdfs?.map((pdf) => (
            <div
              key={pdf.id}
              className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-shadow"
            >
              <div className="p-6 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                <div className="flex gap-4 items-center">
                  <div className="h-10 w-10 rounded-full bg-slate-100 flex items-center justify-center text-slate-400">
                    <FaUserCircle size={24} />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-slate-800">
                      {pdf?.user?.user_profile?.name || "No Name"}
                    </h3>
                    <p className="text-xs text-slate-400 font-medium">
                      {pdf?.user?.email} • ID: #{pdf.id}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full md:w-auto">
                  <span
                    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                      pdf.status === "approved"
                        ? "bg-emerald-50 text-emerald-600 border-emerald-100"
                        : "bg-amber-50 text-amber-600 border-amber-100"
                    }`}
                  >
                    {pdf.status}
                  </span>
                  <button
                    onClick={() =>
                      setModalState({ isOpen: true, selectedPdf: pdf })
                    }
                    className="flex-1 md:flex-none flex items-center justify-center gap-2 px-4 py-2 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold rounded-lg border border-slate-200 transition-colors"
                  >
                    View Main Docs <FaChevronRight size={10} />
                  </button>
                </div>
              </div>

              <div className="bg-[#FBFCFD] border-t border-slate-100 p-6 grid grid-cols-1 lg:grid-cols-2 gap-8">
                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                    Upload Evidence
                  </h4>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => {
                        setActivePdfId(pdf.id);
                        fileInputRef.current.click();
                      }}
                      className="flex-1 flex items-center justify-center gap-2 border-2 border-dashed border-slate-200 rounded-lg py-3 text-xs font-medium text-slate-500 hover:border-[#0B2A52]/30 hover:text-[#0B2A52] transition-all"
                    >
                      <FaPlus size={10} /> Select Files
                    </button>
                    {evidenceFiles[pdf.id]?.length > 0 && (
                      <button
                        onClick={() => handleUploadSubmit(pdf.id)}
                        disabled={isUploading}
                        className="bg-slate-800 text-white px-5 py-3 rounded-lg text-xs font-bold hover:bg-[#0B2A52] disabled:opacity-50 transition-colors"
                      >
                        {isUploading ? "..." : "Upload"}
                      </button>
                    )}
                  </div>

                  {evidenceFiles[pdf.id]?.length > 0 && (
                    <div className="mt-3 space-y-2">
                      {evidenceFiles[pdf.id].map((f, i) => (
                        <div
                          key={i}
                          className="flex items-center justify-between bg-white border border-slate-200 px-3 py-2 rounded-md text-[11px] font-medium"
                        >
                          <span className="truncate text-slate-600">
                            {f.name}
                          </span>
                          <button
                            onClick={() => removeLocalFile(pdf.id, i)}
                            className="text-slate-300 hover:text-rose-500"
                          >
                            <FaTimes />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div>
                  <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
                    Recent Evidence
                  </h4>
                  <div className="space-y-2">
                    {evidenceList
                      ?.filter(
                        (ev) =>
                          ev.va_form === pdf.id || ev.user.id === pdf.user.id
                      )
                      .map((ev) => (
                        <div
                          key={ev.id}
                          className="flex items-center justify-between bg-white border border-slate-100 p-3 rounded-lg hover:border-slate-300 transition-colors group"
                        >
                          <div className="flex items-center gap-3 overflow-hidden">
                            <FaFilePdf className="text-rose-400 shrink-0" />
                            <div className="overflow-hidden">
                              <p className="text-xs font-semibold text-slate-700 truncate">
                                {extractPdfName(ev.file)}
                              </p>
                              <p className="text-[10px] text-slate-400 flex items-center gap-1">
                                <FaClock size={8} />{" "}
                                {formatDateTime(ev.created_at)}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => openPdfViewer(ev.file, "Evidence")}
                              className="p-2 text-slate-300 hover:text-[#0B2A52] transition-colors"
                            >
                              <FaRegEye size={14} />
                            </button>
                            <button
                              onClick={() =>
                                setDeleteModal({
                                  isOpen: true,
                                  evidenceId: ev.id,
                                })
                              }
                              className="p-2 text-slate-300 hover:text-rose-500 transition-colors"
                            >
                              <FaTrash size={12} />
                            </button>
                          </div>
                        </div>
                      ))}
                    {/* {evidenceList?.filter((ev) => ev.va_form === pdf.id)
                      .length === 0 && (
                      <p className="text-xs text-slate-400 italic py-2">
                        No evidence documents found.
                      </p>
                    )} */}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      <input
        type="file"
        multiple
        ref={fileInputRef}
        className="hidden"
        onChange={(e) => handleFileChange(e, activePdfId)}
        accept=".pdf,.jpg,.jpeg,.png"
      />

      {/* --- Main Docs Modal --- */}
      {modalState.isOpen && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-xl rounded-2xl shadow-xl overflow-hidden border border-slate-200">
            <div className="px-6 py-4 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <h3 className="font-bold text-slate-800 text-lg">
                Main Documents
              </h3>
              <button
                onClick={() =>
                  setModalState({ isOpen: false, selectedPdf: null })
                }
                className="text-slate-400 hover:text-slate-600 transition-colors"
              >
                <FaTimes size={18} />
              </button>
            </div>
            <div className="p-6 max-h-[60vh] overflow-y-auto space-y-3">
              {modalState.selectedPdf?.documents?.length > 0 ? (
                modalState.selectedPdf.documents.map((doc) => (
                  <div
                    key={doc.id}
                    className="flex items-center justify-between p-4 bg-slate-50 border border-slate-100 rounded-xl group hover:bg-white hover:border-indigo-100 transition-all"
                  >
                    <div className="flex items-center gap-4">
                      <FaFilePdf className="text-rose-500" size={20} />
                      <div>
                        <p className="text-xs font-bold text-slate-700">
                          {extractPdfName(doc.file)}
                        </p>
                        <span className="text-[9px] font-bold text-indigo-500 uppercase tracking-tighter">
                          {doc.document_type || "Standard Form"}
                        </span>
                      </div>
                    </div>
                    <button
                      onClick={() =>
                        openPdfViewer(doc.file, extractPdfName(doc.file))
                      }
                      className="p-3 bg-white border border-slate-200 rounded-lg text-slate-500 hover:text-indigo-600 transition-all shadow-sm"
                    >
                      <FaRegEye size={16} />
                    </button>
                  </div>
                ))
              ) : (
                <div className="text-center py-8">
                  <p className="text-sm text-slate-400">
                    No documents attached.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* --- Confirmation Delete Modal --- */}
      {deleteModal.isOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[200] flex items-center justify-center p-4">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl overflow-hidden border border-slate-100 animate-in fade-in zoom-in duration-200">
            <div className="p-8 text-center">
              <div className="mx-auto w-16 h-16 bg-rose-50 rounded-full flex items-center justify-center text-rose-500 mb-4">
                <FaExclamationTriangle size={28} />
              </div>
              <h3 className="text-lg font-bold text-slate-800 mb-2">
                Delete Evidence?
              </h3>
              <p className="text-sm text-slate-500 leading-relaxed">
                This action cannot be undone. This document will be permanently
                removed from the system.
              </p>
            </div>
            <div className="flex border-t border-slate-100">
              <button
                onClick={() =>
                  setDeleteModal({ isOpen: false, evidenceId: null })
                }
                className="flex-1 py-4 text-sm font-semibold text-slate-500 hover:bg-slate-50 transition-colors border-r border-slate-100"
              >
                Cancel
              </button>
              <button
                onClick={confirmDeleteEvidence}
                className="flex-1 py-4 text-sm font-bold text-rose-600 hover:bg-rose-50 transition-colors"
              >
                Yes, Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* --- Fullscreen Viewer --- */}
      {pdfViewerState.isOpen && (
        <div className="fixed inset-0 bg-white z-[120] flex flex-col">
          <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
            <h3 className="text-sm font-bold text-slate-800">
              {pdfViewerState.pdfName}
            </h3>
            <button
              onClick={() => setPdfViewerState({ isOpen: false })}
              className="text-xs font-bold px-4 py-2 bg-rose-50 text-rose-600 rounded-lg hover:bg-rose-600 hover:text-white transition-all"
            >
              CLOSE VIEWER
            </button>
          </div>
          <iframe
            src={pdfViewerState.pdfUrl}
            className="flex-1 w-full bg-slate-50 border-none"
          />
        </div>
      )}
    </div>
  );
});

VAForm.displayName = "VAForm";
export default VAForm;
