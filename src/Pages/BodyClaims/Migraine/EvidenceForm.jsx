// import { useForm } from "react-hook-form";
// import { useNavigate } from "react-router-dom";
// import { useEffect, useRef, useState } from "react";
// import Lottie from "lottie-react";
// import { Play, Pause } from "lucide-react";

// import backgroundMusic from "../../../../src/henas_voice/hannah_upload_file_section.mp3";
// import audioWave from "../../../../public/Voice.json";
// import { toast, Toaster } from "sonner";

// const EvidenceForm = () => {
//   const navigate = useNavigate();
//   const audioRef = useRef(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [audioError, setAudioError] = useState(null);

//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const token = localStorage.getItem("access_token");

//   const {
//     register,
//     handleSubmit,
//     watch,
//     trigger,
//     formState: { errors },
//   } = useForm({
//     defaultValues: {
//       hasEvidence: "",
//       evidenceType: "",
//       file: null,
//     },
//   });

//   const hasEvidence = watch("hasEvidence");

//   useEffect(() => {
//     const playAudio = async () => {
//       if (audioRef.current) {
//         try {
//           await audioRef.current.play();
//           setIsPlaying(true);
//           setAudioError(null);
//         } catch (error) {
//           console.warn("Autoplay blocked:", error);
//           setIsPlaying(false);
//           setAudioError("Tap to play");
//         }
//       }
//     };
//     playAudio();

//     return () => {
//       if (audioRef.current) {
//         audioRef.current.pause();
//         audioRef.current.currentTime = 0;
//       }
//     };
//   }, []);

//   const toggleAudio = () => {
//     if (!audioRef.current) return;
//     if (isPlaying) {
//       audioRef.current.pause();
//       setIsPlaying(false);
//     } else {
//       audioRef.current
//         .play()
//         .then(() => {
//           setIsPlaying(true);
//           setAudioError(null);
//         })
//         .catch(() => setAudioError("Playback failed"));
//     }
//   };

//   const handleAudioEnded = () => {
//     setIsPlaying(false);
//   };

//   useEffect(() => {
//     if (hasEvidence === "yes") {
//       trigger("file");
//     }
//   }, [hasEvidence, trigger]);

//   const onSubmit = async (data) => {
//     if (audioRef.current) audioRef.current.pause();

//     setIsSubmitting(true);

//     const payloadForConsole = {
//       hasEvidence: data.hasEvidence,
//       evidenceType: data.hasEvidence === "yes" ? data.evidenceType : "",
//       file: data.file?.[0] ? data.file[0].name : "No file selected",
//     };
//     console.log("Submitting Payload Details:", payloadForConsole);

//     const formData = new FormData();
//     formData.append("hasEvidence", data.hasEvidence);

//     if (data.hasEvidence === "yes") {
//       formData.append("evidenceType", data.evidenceType);
//       if (data.file?.[0]) {
//         formData.append("file", data.file[0]);
//       }
//     } else {
//       formData.append("evidenceType", "");
//       formData.append("file", "");
//     }

//     try {
//       const response = await fetch(
//         "http://10.10.13.73:5000/api/vaform/evidences/",
//         {
//           method: "POST",
//           headers: {
//             Authorization: `Bearer ${token}`,
//           },
//           body: formData,
//         }
//       );

//       const result = await response.json();
//       console.log(result, "data result");

//       if (response.ok) {
//         toast.success(result?.message || "Success!");
//         console.log("Success Response:", result);

//         setTimeout(() => {
//           navigate("/progress_message");
//         }, 1200);
//       } else {
//         console.error("Server Error:", result);
//         alert("Submission failed. Please check the data.");
//       }
//     } catch (error) {
//       console.error("Network Error:", error);
//       alert("Something went wrong. Please try again later.");
//     } finally {
//       setIsSubmitting(false);
//     }
//   };

//   return (
//     <section>
//       <div className="mx-auto bg-white dark:bg-white mt-24 md:pt-0">
//         <Toaster position="bottom-right" richColors />
//         <audio
//           ref={audioRef}
//           src={backgroundMusic}
//           loop={false}
//           onEnded={handleAudioEnded}
//         />

//         <div className="flex flex-col items-center justify-center md:min-h-screen min-h-[85vh] p-4">
//           <div className="w-full max-w-4xl flex justify-end mb-4">
//             <button
//               type="button"
//               onClick={toggleAudio}
//               className="flex items-center gap-2 py-2 text-white rounded-lg transition-colors"
//             >
//               {isPlaying ? (
//                 <>
//                   <Lottie
//                     animationData={audioWave}
//                     loop
//                     autoplay
//                     className="w-20 h-14"
//                   />
//                   <div className="bg-gray-200 p-2 shadow-md border border-gray-400 rounded-full">
//                     <Pause size={16} className="text-gray-900" />
//                   </div>
//                 </>
//               ) : (
//                 <>
//                   <div className="bg-gray-200 p-2 shadow-md border border-gray-400 rounded-full">
//                     <Play size={14} className="text-gray-900" />
//                   </div>
//                   {audioError && (
//                     <span className="ml-2 text-sm text-gray-500">
//                       {audioError}
//                     </span>
//                   )}
//                 </>
//               )}
//             </button>
//           </div>

//           <form
//             onSubmit={handleSubmit(onSubmit)}
//             className="w-full max-w-4xl bg-white dark:bg-white p-6 rounded-md shadow-md border border-gray-100"
//           >
//             <div className="mb-6">
//               <label className="block text-black font-semibold mb-2 uppercase">
//                 Do you have any supporting evidence to upload?
//               </label>

//               <select
//                 {...register("hasEvidence", {
//                   required: "Please select an option",
//                 })}
//                 className={`mt-1 block w-full p-2 border uppercase border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 bg-white ${
//                   errors.hasEvidence ? "border-red-500" : ""
//                 }`}
//               >
//                 <option value="" disabled>
//                   Select an option
//                 </option>
//                 <option value="yes">YES</option>
//                 <option value="no">NO</option>
//               </select>

//               {errors.hasEvidence && (
//                 <p className="text-red-500 text-sm mt-1">
//                   {errors.hasEvidence.message}
//                 </p>
//               )}
//             </div>

//             {hasEvidence === "yes" && (
//               <>
//                 <div className="mb-6">
//                   <label className="block text-black font-semibold mb-2 uppercase">
//                     Upload File
//                   </label>

//                   <div className="border-2 border-dashed border-gray-300 rounded-md p-4 text-center bg-white ">
//                     <p className="text-gray-600 uppercase mb-2">
//                       {watch("file")?.[0]?.name ||
//                         "Click to upload or drag & drop"}
//                     </p>

//                     <input
//                       type="file"
//                       {...register("file", {
//                         required:
//                           hasEvidence === "yes"
//                             ? "Please upload a file"
//                             : false,
//                       })}
//                       className="block w-full text-sm text-gray-700 file:mr-4 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-gray-100 file:text-gray-800 hover:file:bg-gray-200"
//                     />
//                     {errors.file && (
//                       <p className="text-red-500 text-sm mt-1">
//                         {errors.file.message}
//                       </p>
//                     )}
//                   </div>
//                 </div>

//                 <div className="mb-6">
//                   <label className="block text-black font-semibold mb-2 uppercase">
//                     What type of evidence are you submitting?
//                   </label>

//                   <select
//                     {...register("evidenceType", {
//                       required: "This field is required",
//                     })}
//                     className={`mt-1 block w-full p-2 border uppercase border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 bg-white ${
//                       errors.evidenceType ? "border-red-500" : ""
//                     }`}
//                   >
//                     <option value="" disabled>
//                       Select an option
//                     </option>
//                     <option value="buddy">Buddy Statements</option>
//                     <option value="police">Police/Incident Reports</option>
//                     <option value="news">News Articles</option>
//                     <option value="medical">Medical Records</option>
//                   </select>

//                   {errors.evidenceType && (
//                     <p className="text-red-500 text-sm mt-1">
//                       {errors.evidenceType.message}
//                     </p>
//                   )}
//                 </div>
//               </>
//             )}

//             {/* Buttons */}
//             <div className="flex flex-col gap-4 mt-8">
//               <button
//                 type="submit"
//                 disabled={isSubmitting}
//                 className="w-full py-2.5 text-white font-semibold uppercase rounded-md bg-[#B31942] hover:bg-[#9d1438] transition shadow-md disabled:bg-gray-400"
//               >
//                 {isSubmitting ? "Submitting..." : "Continue"}
//               </button>

//               <button
//                 type="button"
//                 onClick={() => navigate(-1)}
//                 className="w-full py-2.5 text-white font-semibold uppercase rounded-md bg-[#0B2A52] hover:bg-[#071d38] transition shadow-md"
//               >
//                 Back
//               </button>
//             </div>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default EvidenceForm;

import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import Lottie from "lottie-react";
import { Play, Pause, X } from "lucide-react";

import backgroundMusic from "../../../../src/henas_voice/hannah_upload_file_section.mp3";
import audioWave from "../../../../public/Voice.json";
import { toast, Toaster } from "sonner";

const EvidenceForm = () => {
  const navigate = useNavigate();
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState([]);
  const token = localStorage.getItem("access_token");

  const {
    register,
    handleSubmit,
    watch,
    trigger,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      hasEvidence: "",
      evidenceType: "",
      file: null,
    },
  });

  const hasEvidence = watch("hasEvidence");

  // Allowed file types
  const allowedTypes = [
    "application/pdf",
    "image/jpeg",
    "image/jpg",
    "image/png",
    "image/heic",
  ];

  const allowedExtensions = [".pdf", ".jpg", ".jpeg", ".png", ".heic"];

  useEffect(() => {
    const playAudio = async () => {
      if (audioRef.current) {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
          setAudioError(null);
        } catch (error) {
          console.warn("Autoplay blocked:", error);
          setIsPlaying(false);
          setAudioError("Tap to play");
        }
      }
    };
    playAudio();

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.currentTime = 0;
      }
    };
  }, []);

  const toggleAudio = () => {
    if (!audioRef.current) return;
    if (isPlaying) {
      audioRef.current.pause();
      setIsPlaying(false);
    } else {
      audioRef.current
        .play()
        .then(() => {
          setIsPlaying(true);
          setAudioError(null);
        })
        .catch(() => setAudioError("Playback failed"));
    }
  };

  const handleAudioEnded = () => {
    setIsPlaying(false);
  };

  useEffect(() => {
    if (hasEvidence === "yes") {
      trigger("file");
    }
  }, [hasEvidence, trigger]);

  const handleFileChange = (e) => {
    const files = Array.from(e.target.files);
    const validFiles = [];
    const invalidFiles = [];

    files.forEach((file) => {
      const fileExtension = "." + file.name.split(".").pop().toLowerCase();
      const isValidType =
        allowedTypes.includes(file.type) ||
        allowedExtensions.includes(fileExtension);

      if (isValidType) {
        validFiles.push(file);
      } else {
        invalidFiles.push(file.name);
      }
    });

    if (invalidFiles.length > 0) {
      toast.error(
        `Invalid file type(s): ${invalidFiles.join(", ")}. Only PDF, JPG, JPEG, PNG, and HEIC files are allowed.`
      );
    }

    if (validFiles.length > 0) {
      const newFiles = [...selectedFiles, ...validFiles];
      setSelectedFiles(newFiles);

      // Create a new DataTransfer object to update the file input
      const dataTransfer = new DataTransfer();
      newFiles.forEach((file) => dataTransfer.items.add(file));
      setValue("file", dataTransfer.files);
    }

    // Reset the input to allow re-selecting the same file
    e.target.value = "";
  };

  const removeFile = (indexToRemove) => {
    const newFiles = selectedFiles.filter(
      (_, index) => index !== indexToRemove
    );
    setSelectedFiles(newFiles);

    // Update the form value
    const dataTransfer = new DataTransfer();
    newFiles.forEach((file) => dataTransfer.items.add(file));
    setValue("file", dataTransfer.files);
  };

  const onSubmit = async (data) => {
    if (audioRef.current) audioRef.current.pause();

    setIsSubmitting(true);

    const payloadForConsole = {
      hasEvidence: data.hasEvidence,
      evidenceType: data.hasEvidence === "yes" ? data.evidenceType : "",
      files:
        selectedFiles.length > 0
          ? selectedFiles.map((f) => f.name).join(", ")
          : "No files selected",
    };
    console.log("Submitting Payload Details:", payloadForConsole);

    const formData = new FormData();
    formData.append("hasEvidence", data.hasEvidence);

    if (data.hasEvidence === "yes") {
      formData.append("evidenceType", data.evidenceType);

      // Append all files
      if (selectedFiles.length > 0) {
        selectedFiles.forEach((file) => {
          formData.append("file", file);
        });
      }
    } else {
      formData.append("evidenceType", "");
      formData.append("file", "");
    }

    try {
      const response = await fetch(
        "http://10.10.13.73:5000/api/vaform/evidences/",
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
          },
          body: formData,
        }
      );

      const result = await response.json();
      console.log(result, "data result");

      if (response.ok) {
        toast.success(result?.message || "Success!");
        console.log("Success Response:", result);

        setTimeout(() => {
          navigate("/progress_message");
        }, 1200);
      } else {
        console.error("Server Error:", result);
        toast.error(
          result?.message || "Submission failed. Please check the data."
        );
      }
    } catch (error) {
      console.error("Network Error:", error);
      toast.error("Something went wrong. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section>
      <div className="mx-auto bg-white dark:bg-white mt-24 md:pt-0">
        <Toaster position="bottom-right" richColors />
        <audio
          ref={audioRef}
          src={backgroundMusic}
          loop={false}
          onEnded={handleAudioEnded}
        />

        <div className="flex flex-col items-center justify-center md:min-h-screen min-h-[85vh] p-4">
          <div className="w-full max-w-4xl flex justify-end mb-4">
            <button
              type="button"
              onClick={toggleAudio}
              className="flex items-center gap-2 py-2 text-white rounded-lg transition-colors"
            >
              {isPlaying ? (
                <>
                  <Lottie
                    animationData={audioWave}
                    loop
                    autoplay
                    className="w-20 h-14"
                  />
                  <div className="bg-gray-200 p-2 shadow-md border border-gray-400 rounded-full">
                    <Pause size={16} className="text-gray-900" />
                  </div>
                </>
              ) : (
                <>
                  <div className="bg-gray-200 p-2 shadow-md border border-gray-400 rounded-full">
                    <Play size={14} className="text-gray-900" />
                  </div>
                  {audioError && (
                    <span className="ml-2 text-sm text-gray-500">
                      {audioError}
                    </span>
                  )}
                </>
              )}
            </button>
          </div>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-full max-w-4xl bg-white dark:bg-white p-6 rounded-md shadow-md border border-gray-100"
          >
            <div className="mb-6">
              <label className="block text-black font-semibold mb-2 uppercase">
                Do you have any supporting evidence to upload?
              </label>

              <select
                {...register("hasEvidence", {
                  required: "Please select an option",
                })}
                className={`mt-1 block w-full p-2 border uppercase border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 bg-white ${
                  errors.hasEvidence ? "border-red-500" : ""
                }`}
              >
                <option value="" disabled>
                  Select an option
                </option>
                <option value="yes">YES</option>
                <option value="no">NO</option>
              </select>

              {errors.hasEvidence && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.hasEvidence.message}
                </p>
              )}
            </div>

            {hasEvidence === "yes" && (
              <>
                <div className="mb-6">
                  <label className="block text-black font-semibold mb-2 uppercase">
                    Upload Files (PDF, JPG, JPEG, PNG, HEIC)
                  </label>

                  <div className="border-2 border-dashed border-gray-300 rounded-md p-4 text-center bg-white">
                    <p className="text-gray-600 uppercase mb-2">
                      Click to upload or drag & drop multiple files
                    </p>

                    <input
                      type="file"
                      multiple
                      accept=".pdf,.jpg,.jpeg,.png,.heic"
                      onChange={handleFileChange}
                      className="block w-full text-sm text-gray-700 file:mr-4 file:py-1.5 file:px-3 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-gray-100 file:text-gray-800 hover:file:bg-gray-200"
                    />

                    {selectedFiles.length === 0 && hasEvidence === "yes" && (
                      <p className="text-red-500 text-sm mt-1">
                        Please upload at least one file
                      </p>
                    )}
                  </div>

                  {/* Display selected files */}
                  {selectedFiles.length > 0 && (
                    <div className="mt-4 space-y-2">
                      <p className="text-sm font-semibold text-gray-700">
                        Selected Files ({selectedFiles.length}):
                      </p>
                      {selectedFiles.map((file, index) => (
                        <div
                          key={index}
                          className="flex items-center justify-between bg-gray-50 p-2 rounded border border-gray-200"
                        >
                          <span className="text-sm text-gray-700 truncate flex-1">
                            {file.name}
                          </span>
                          <button
                            type="button"
                            onClick={() => removeFile(index)}
                            className="ml-2 p-1 hover:bg-gray-200 rounded transition"
                          >
                            <X size={16} className="text-red-500" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="mb-6">
                  <label className="block text-black font-semibold mb-2 uppercase">
                    What type of evidence are you submitting?
                  </label>

                  <select
                    {...register("evidenceType", {
                      required: "This field is required",
                    })}
                    className={`mt-1 block w-full p-2 border uppercase border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm text-gray-700 bg-white ${
                      errors.evidenceType ? "border-red-500" : ""
                    }`}
                  >
                    <option value="" disabled>
                      Select an option
                    </option>
                    <option value="buddy">Buddy Statements</option>
                    <option value="police">Police/Incident Reports</option>
                    <option value="news">News Articles</option>
                    <option value="medical">Medical Records</option>
                  </select>

                  {errors.evidenceType && (
                    <p className="text-red-500 text-sm mt-1">
                      {errors.evidenceType.message}
                    </p>
                  )}
                </div>
              </>
            )}

            {/* Buttons */}
            <div className="flex flex-col gap-4 mt-8">
              <button
                type="submit"
                disabled={
                  isSubmitting ||
                  (hasEvidence === "yes" && selectedFiles.length === 0)
                }
                className="w-full py-2.5 text-white font-semibold uppercase rounded-md bg-[#B31942] hover:bg-[#9d1438] transition shadow-md disabled:bg-gray-400 disabled:cursor-not-allowed"
              >
                {isSubmitting ? "Submitting..." : "Continue"}
              </button>

              <button
                type="button"
                onClick={() => navigate(-1)}
                className="w-full py-2.5 text-white font-semibold uppercase rounded-md bg-[#0B2A52] hover:bg-[#071d38] transition shadow-md"
              >
                Back
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
};

export default EvidenceForm;
