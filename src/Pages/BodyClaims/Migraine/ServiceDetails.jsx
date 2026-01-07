// import { useForm } from "react-hook-form";
// import { Link, useNavigate } from "react-router-dom";
// import { useEffect, useRef, useState } from "react";
// import Lottie from "lottie-react";
// import { Play, Pause } from "lucide-react";
// import backgroundMusic from "../../../henas_voice/Body_Health_henna.mp3";
// import audioWave from "../../../../public/Voice.json";

// const ServiceDetails = () => {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();
//   const navigate = useNavigate();
//   const audioRef = useRef(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [audioError, setAudioError] = useState(null);

//   useEffect(() => {
//     if (audioRef.current) {
//       audioRef.current
//         .play()
//         .then(() => {
//           setIsPlaying(true);
//         })
//         .catch((error) => {
//           console.error("Error playing audio:", error);
//           setIsPlaying(false);
//           setAudioError(
//             "Audio playback was blocked. Click the play button to start."
//           );
//         });
//     }

//     return () => {
//       if (audioRef.current) {
//         audioRef.current.pause();
//       }
//     };
//   }, []);

//   // Toggle play/pause
//   const toggleAudio = () => {
//     if (audioRef.current) {
//       if (isPlaying) {
//         audioRef.current.pause();
//         setIsPlaying(false);
//         setAudioError(null);
//       } else {
//         audioRef.current
//           .play()
//           .then(() => {
//             setIsPlaying(true);
//             setAudioError(null);
//           })
//           .catch((error) => {
//             console.error("Error playing audio:", error);
//             setAudioError("Failed to play audio. Please try again.");
//           });
//       }
//     }
//   };

//   const onSubmit = (data) => {
//     console.log(data);
//     localStorage.setItem("service_details", JSON.stringify(data));
//     if (audioRef.current) {
//       audioRef.current.pause();
//     }
//     navigate("/shifts");
//   };

//   return (
//     <div className="flex justify-center items-center min-h-[85vh] dark:bg-white md:min-h-screen md:bg-gray-100">
//       <div className="bg-white md:shadow-md rounded-lg md:p-6 p-2 w-full max-w-4xl space-y-6 pt-14 py-10">
//         {/* Audio Element */}
//         <audio ref={audioRef} src={backgroundMusic} loop />

//         <div className="flex flex-col items-center bg-[#0A3161] p-8 rounded-md md:w-3/6 mx-auto mt-20 md:pt-0">
//           <div className="md:w-28 md:h-28 mb-4">
//             <img
//               src="https://i.ibb.co.com/FLFMyh5F/Group-2147225241.png"
//               alt="Mental Health Logo"
//               className="w-full h-full object-contain"
//             />
//           </div>
//           <h1 className="text-2xl md:text-[24px] font-semibold text-center text-white">
//             body health
//           </h1>
//         </div>

//         <div className="flex justify-end mb-6">
//           <button
//             type="button"
//             onClick={toggleAudio}
//             aria-label={isPlaying ? "Pause audio" : "Play audio"}
//             className="flex items-center gap-2  py-2  text-white rounded-lg
//             transition-colors"
//           >
//             {isPlaying ? (
//               <>
//                 <Lottie
//                   animationData={audioWave}
//                   loop
//                   autoplay
//                   className="w-20 h-14"
//                 />
//                 <div className="bg-gray-200 p-2 shadow-md border border-gray-400 rounded-full">
//                   <Pause size={16} className="text-gray-900" />
//                 </div>
//               </>
//             ) : (
//               <>
//                 <div className="bg-gray-200 p-2 shadow-md border border-gray-400 rounded-full">
//                   <Play size={14} className="text-gray-900" />
//                 </div>
//               </>
//             )}
//           </button>
//         </div>

//         {/* Form Section */}
//         <form
//           onSubmit={handleSubmit(onSubmit)}
//           className="space-y-4 px-1 md:px-0"
//         >
//           {/* Job/Role in the Service */}
//           <label className="block text-sm font-medium text-gray-700">
//             What was your job/role in the service?
//             <input
//               {...register("body_jobRole", {
//                 required: "This field is required",
//               })}
//               type="text"
//               className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border uppercase border-gray-300 rounded-md text-sm ${
//                 errors.body_jobRole ? "border-red-500" : ""
//               }`}
//               placeholder="Enter your job/role"
//             />
//             {errors.body_jobRole && (
//               <span className="text-red-500 text-sm">
//                 {errors.body_jobRole.message}
//               </span>
//             )}
//           </label>

//           {/* Responsibilities Description */}
//           <label className="block text-sm font-medium text-gray-700">
//             Please describe your responsibilities
//             <textarea
//               {...register("body_responsibilities", {
//                 required: "This field is required",
//               })}
//               className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border uppercase border-gray-300 rounded-md text-sm h-32 resize-none ${
//                 errors.body_responsibilities ? "border-red-500" : ""
//               }`}
//               placeholder="Enter description"
//             />
//             {errors.body_responsibilities && (
//               <span className="text-red-500 text-sm">
//                 {errors.body_responsibilities.message}
//               </span>
//             )}
//           </label>

//           <div className="flex justify-center gap-4 mt-6">
//             <Link
//               to="#"
//               className="bg-white text-blue-800 px-6 py-2 border border-blue-800 rounded-md hover:bg-gray-100 w-full text-center font-semibold"
//               onClick={() => window.history.back()}
//             >
//               Back
//             </Link>

//             <button
//               type="submit"
//               className="bg-[#B31942] uppercase text-white px-6 py-2 rounded-md hover:bg-[#aa2b4d] focus:outline-none focus:ring-2 focus:ring-red-500 w-full font-semibold"
//             >
//               Continue
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ServiceDetails;

// import { useForm } from "react-hook-form";
// import { Link, useNavigate } from "react-router-dom";
// import { useEffect, useRef, useState } from "react";
// import Lottie from "lottie-react";
// import { Play, Pause } from "lucide-react";
// import backgroundMusic from "../../../henas_voice/Body_Health_henna.mp3";
// import audioWave from "../../../../public/Voice.json";

// const ServiceDetails = () => {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm();
//   const navigate = useNavigate();
//   const audioRef = useRef(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [audioError, setAudioError] = useState(null);

//   useEffect(() => {
//     if (audioRef.current) {
//       audioRef.current
//         .play()
//         .then(() => {
//           setIsPlaying(true);
//         })
//         .catch((error) => {
//           console.error("Error playing audio:", error);
//           setIsPlaying(false);
//           setAudioError(
//             "Audio playback was blocked. Click the play button to start."
//           );
//         });
//     }

//     return () => {
//       if (audioRef.current) {
//         audioRef.current.pause();
//       }
//     };
//   }, []);

//   // Sync state when audio ends naturally
//   const handleAudioEnded = () => {
//     setIsPlaying(false);
//   };

//   // Toggle play/pause
//   const toggleAudio = () => {
//     if (audioRef.current) {
//       if (isPlaying) {
//         audioRef.current.pause();
//         setIsPlaying(false);
//         setAudioError(null);
//       } else {
//         audioRef.current
//           .play()
//           .then(() => {
//             setIsPlaying(true);
//             setAudioError(null);
//           })
//           .catch((error) => {
//             console.error("Error playing audio:", error);
//             setAudioError("Failed to play audio. Please try again.");
//           });
//       }
//     }
//   };

//   const onSubmit = (data) => {
//     console.log(data);
//     localStorage.setItem("service_details", JSON.stringify(data));
//     if (audioRef.current) {
//       audioRef.current.pause();
//     }
//     navigate("/shifts");
//   };

//   return (
//     <div className="flex justify-center items-center min-h-[85vh] dark:bg-white md:min-h-screen md:bg-gray-100">
//       <div className="bg-white md:shadow-md rounded-lg md:p-6 p-2 w-full max-w-4xl space-y-6 pt-14 py-10">
//         {/* FIXED: Removed loop and added onEnded */}
//         <audio
//           ref={audioRef}
//           src={backgroundMusic}
//           onEnded={handleAudioEnded}
//         />

//         <div className="flex flex-col items-center bg-[#0A3161] p-8 rounded-md md:w-3/6 mx-auto mt-20 md:pt-0">
//           <div className="md:w-28 md:h-28 mb-4">
//             <img
//               src="https://i.ibb.co.com/FLFMyh5F/Group-2147225241.png"
//               alt="Mental Health Logo"
//               className="w-full h-full object-contain"
//             />
//           </div>
//           <h1 className="text-2xl md:text-[24px] font-semibold text-center text-white">
//             body health
//           </h1>
//         </div>

//         <div className="flex justify-end mb-6">
//           <button
//             type="button"
//             onClick={toggleAudio}
//             aria-label={isPlaying ? "Pause audio" : "Play audio"}
//             className="flex items-center gap-2  py-2  text-white rounded-lg
//             transition-colors"
//           >
//             {isPlaying ? (
//               <>
//                 <Lottie
//                   animationData={audioWave}
//                   loop
//                   autoplay
//                   className="w-20 h-14"
//                 />
//                 <div className="bg-gray-200 p-2 shadow-md border border-gray-400 rounded-full">
//                   <Pause size={16} className="text-gray-900" />
//                 </div>
//               </>
//             ) : (
//               <>
//                 <div className="bg-gray-200 p-2 shadow-md border border-gray-400 rounded-full">
//                   <Play size={14} className="text-gray-900" />
//                 </div>
//               </>
//             )}
//           </button>
//         </div>

//         {/* Form Section */}
//         <form
//           onSubmit={handleSubmit(onSubmit)}
//           className="space-y-4 px-1 md:px-0"
//         >
//           {/* Job/Role in the Service */}
//           <label className="block text-sm font-medium text-gray-700">
//             What was your job/role in the service?
//             <input
//               {...register("body_jobRole", {
//                 required: "This field is required",
//               })}
//               type="text"
//               className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border uppercase border-gray-300 rounded-md text-sm ${
//                 errors.body_jobRole ? "border-red-500" : ""
//               }`}
//               placeholder="Enter your job/role"
//             />
//             {errors.body_jobRole && (
//               <span className="text-red-500 text-sm">
//                 {errors.body_jobRole.message}
//               </span>
//             )}
//           </label>

//           {/* Responsibilities Description */}
//           <label className="block text-sm font-medium text-gray-700">
//             Please describe your responsibilities
//             <textarea
//               {...register("body_responsibilities", {
//                 required: "This field is required",
//               })}
//               className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border uppercase border-gray-300 rounded-md text-sm h-32 resize-none ${
//                 errors.body_responsibilities ? "border-red-500" : ""
//               }`}
//               placeholder="Enter description"
//             />
//             {errors.body_responsibilities && (
//               <span className="text-red-500 text-sm">
//                 {errors.body_responsibilities.message}
//               </span>
//             )}
//           </label>

//           <div className="flex justify-center gap-4 mt-6">
//             <Link
//               to="#"
//               className="bg-white text-blue-800 px-6 py-2 border border-blue-800 rounded-md hover:bg-gray-100 w-full text-center font-semibold"
//               onClick={() => window.history.back()}
//             >
//               Back
//             </Link>

//             <button
//               type="submit"
//               className="bg-[#B31942] uppercase text-white px-6 py-2 rounded-md hover:bg-[#aa2b4d] focus:outline-none focus:ring-2 focus:ring-red-500 w-full font-semibold"
//             >
//               Continue
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default ServiceDetails;

import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import Lottie from "lottie-react";
import { Play, Pause } from "lucide-react";
import backgroundMusic from "../../../henas_voice/Body_Health_henna.mp3";
import audioWave from "../../../../public/Voice.json";

const ServiceDetails = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(null);

  useEffect(() => {
    const playAudio = async () => {
      if (audioRef.current) {
        try {
          await audioRef.current.play();
          setIsPlaying(true);
          setAudioError(null);
        } catch (error) {
          console.error("Autoplay blocked:", error);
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

  const handleAudioEnded = () => {
    setIsPlaying(false);
  };

  const toggleAudio = () => {
    if (audioRef.current) {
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
          .catch(() => {
            setAudioError("Failed to play audio.");
          });
      }
    }
  };

  const onSubmit = (data) => {
    console.log(data);
    localStorage.setItem("service_details", JSON.stringify(data));
    if (audioRef.current) {
      audioRef.current.pause();
    }
    navigate("/shifts");
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] bg-white dark:bg-white pt-14 pb-10 p-4 mx-auto md:pt-0">
      {/* Audio Element - Plays Once */}
      <audio ref={audioRef} src={backgroundMusic} onEnded={handleAudioEnded} />

      {/* Header */}
      <div className="flex flex-col items-center bg-[#0A3161] p-8 rounded-md md:max-w-4xl w-full mx-auto mb-10 mt-20 md:pt-10">
        <div className="md:w-28 md:h-28 mb-4">
          <img
            src="https://i.ibb.co.com/FLFMyh5F/Group-2147225241.png"
            alt="Body Health Logo"
            className="w-full h-full object-contain"
          />
        </div>
        <h1 className="text-xl md:text-[24px] font-semibold text-center text-white">
          Body Health
        </h1>
      </div>

      {/* Audio Control - Right Aligned */}
      <div className="flex justify-end mb-6 w-full max-w-4xl">
        <button
          type="button"
          onClick={toggleAudio}
          aria-label={isPlaying ? "Pause audio" : "Play audio"}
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
                <span className="ml-2 text-sm text-gray-600">{audioError}</span>
              )}
            </>
          )}
        </button>
      </div>

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="w-full bg-white dark:bg-white max-w-4xl"
      >
        {/* Job/Role */}
        <div className="mb-6">
          <label className="block text-gray-900 dark:text-gray-900 font-semibold mb-2">
            WHAT WAS YOUR JOB/ROLE IN THE SERVICE?
          </label>
          <input
            {...register("body_jobRole", {
              required: "This field is required",
            })}
            type="text"
            className={`mt-1 block w-full p-2 dark:bg-white dark:border-gray-600 dark:text-gray-900 border uppercase border-gray-300 rounded-md text-sm text-gray-700 ${
              errors.body_jobRole ? "border-red-500" : ""
            }`}
            placeholder="Enter your job/role"
          />
          {errors.body_jobRole && (
            <p className="text-red-500 text-sm mt-1">
              {errors.body_jobRole.message}
            </p>
          )}
        </div>

        {/* Responsibilities */}
        <div className="mb-6">
          <label className="block text-gray-900 dark:text-gray-900 font-semibold mb-2">
            PLEASE DESCRIBE YOUR RESPONSIBILITIES
          </label>
          <textarea
            {...register("body_responsibilities", {
              required: "This field is required",
            })}
            className={`mt-1 block w-full p-2 dark:bg-white dark:border-gray-600 dark:text-gray-900 border uppercase border-gray-300 rounded-md text-sm text-gray-700 h-32 resize-none ${
              errors.body_responsibilities ? "border-red-500" : ""
            }`}
            placeholder="Enter description"
          />
          {errors.body_responsibilities && (
            <p className="text-red-500 text-sm mt-1">
              {errors.body_responsibilities.message}
            </p>
          )}
        </div>

        {/* Buttons */}
        <div className="flex justify-center gap-4 mt-6">
          <Link
            to="#"
            className="bg-white text-blue-800 px-6 py-2 border border-blue-800 rounded-md hover:bg-gray-100 w-full text-center font-semibold"
            onClick={() => window.history.back()}
          >
            Back
          </Link>

          <button
            type="submit"
            className="bg-[#B31942] uppercase text-white px-6 py-2 rounded-md hover:bg-[#aa2b4d] focus:outline-none focus:ring-2 focus:ring-red-500 w-full font-semibold"
          >
            Continue
          </button>
        </div>
      </form>
    </div>
  );
};

export default ServiceDetails;
