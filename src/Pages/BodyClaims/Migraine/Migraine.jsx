// import React from "react";
// import { useForm } from "react-hook-form";
// import { Link } from "react-router-dom";
// import { useEffect, useRef, useState } from "react";
// import Lottie from "lottie-react";
// import { Play, Pause } from "lucide-react";
// import useCategoryNavigation from "../../../hooks/useCategoryNavigation";
// import { useSelector } from "react-redux";
// import backgroundMusic from "../../../henas_voice/Migraine_Headache_Claim_Information_henna.mp3";
// import audioWave from "../../../../public/Voice.json";

// const Migraine = () => {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     watch,
//   } = useForm();
//   const { navigateToNextCategory } = useCategoryNavigation();
//   const selectedCategories = useSelector(
//     (state) => state.issueSlice.selectedCategories
//   );
//   const audioRef = useRef(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [audioError, setAudioError] = useState(null);

//   const hasReceivedMedicalTreatment = watch("migraineImpactTreatment");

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
//     localStorage.setItem("migraine", JSON.stringify(data));
//     if (audioRef.current) {
//       audioRef.current.pause();
//     }

//     const currentCategoryIndex = selectedCategories.indexOf(
//       "Migraine & Headache Claim Information"
//     );

//     if (currentCategoryIndex !== -1) {
//       if (selectedCategories[currentCategoryIndex + 1]) {
//         const nextCategory = selectedCategories[currentCategoryIndex + 1];
//         navigateToNextCategory(nextCategory);
//       } else {
//         navigateToNextCategory("");
//       }
//     }
//   };

//   return (
//     <div className="flex justify-center items-center dark:bg-white md:min-h-screen md:bg-gray-100 md:pt-32 md:py-10">
//       <div className="bg-white md:shadow-md rounded-2xl md:p-8 p-2 w-full max-w-4xl space-y-8 my-14">
//         {/* Audio Element */}
//         <audio ref={audioRef} src={backgroundMusic} loop />

//         {/* Centered Image and Title */}
//         <div className="flex flex-col items-center bg-[#0A3161] p-8 rounded-md md:w-3/6 mx-auto mt-16 md:pt-0">
//           <div className="md:w-28 md:h-28 mb-4">
//             <img
//               src="https://i.ibb.co.com/VpQtPVqF/Group-1597882744.png"
//               alt="Mental Health Logo"
//               className="w-full h-full object-contain"
//             />
//           </div>
//           <h1 className="text-2xl md:text-[24px] font-semibold text-center text-white">
//             Migraine & Headache <br /> Claim Information
//           </h1>
//         </div>

//         {/* Play/Pause Button */}
//         <div className="flex justify-end mb-6">
//           <button
//             type="button"
//             onClick={toggleAudio}
//             aria-label={isPlaying ? "Pause audio" : "Play audio"}
//             className="flex items-center gap-2 py-2  text-white rounded-lg  transition-colors"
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

//         <form
//           onSubmit={handleSubmit(onSubmit)}
//           className="space-y-6 px-1 md:px-0"
//         >
//           {/* Frequency */}
//           <label className="block text-sm font-medium text-gray-700">
//             How often do your migraines occur?
//             <select
//               {...register("migraineFrequency", {
//                 required: "This field is required",
//               })}
//               className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border border-gray-300 rounded-md uppercase text-sm ${
//                 errors.migraineFrequency ? "border-red-500" : ""
//               }`}
//               defaultValue=""
//             >
//               <option value="" disabled>
//                 Select frequency
//               </option>
//               <option value="1-2 times per month">1-2 times per month</option>
//               <option value="3-4 times per month">3-4 times per month</option>
//               <option value="5-6 times per month">5-6 times per month</option>
//               <option value="6+ times per month">6+ times per month</option>
//             </select>
//             {errors.migraineFrequency && (
//               <span className="text-red-500 text-sm">
//                 {errors.migraineFrequency.message}
//               </span>
//             )}
//           </label>

//           {/* Duration */}
//           <label className="block text-sm font-medium text-gray-700">
//             How long do your migraines typically last?
//             <select
//               {...register("migraineDuration", {
//                 required: "This field is required",
//               })}
//               className={`mt-1 block w-full p-2 border dark:bg-white dark:border-black dark:text-black border-gray-300 rounded-md uppercase text-sm ${
//                 errors.migraineDuration ? "border-red-500" : ""
//               }`}
//               defaultValue=""
//             >
//               <option value="" disabled>
//                 Select duration
//               </option>
//               <option value="Less than 1 hour">Less than 1 hour</option>
//               <option value="1-4 hours">1-4 hours</option>
//               <option value="4-24 hours">4-24 hours</option>
//               <option value="More than 24 hours">More than 24 hours</option>
//             </select>
//             {errors.migraineDuration && (
//               <span className="text-red-500 text-sm">
//                 {errors.migraineDuration.message}
//               </span>
//             )}
//           </label>

//           {/* Symptoms */}
//           <label className="block text-sm font-medium text-gray-700">
//             Do your migraines cause any of the following symptoms?
//             <select
//               {...register("migraineSymptoms", {
//                 required: "This field is required",
//               })}
//               className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border border-gray-300 rounded-md uppercase text-sm ${
//                 errors.migraineSymptoms ? "border-red-500" : ""
//               }`}
//               defaultValue=""
//             >
//               <option value="" disabled>
//                 Select symptoms
//               </option>
//               <option value="Sensitivity to light or sound">
//                 Sensitivity to light or sound
//               </option>
//               <option value="Nausea or vomiting">Nausea or vomiting</option>
//               <option value="Vision changes">Vision changes</option>
//               <option value="Other">Other</option>
//             </select>
//             {errors.migraineSymptoms && (
//               <span className="text-red-500 text-sm">
//                 {errors.migraineSymptoms.message}
//               </span>
//             )}
//           </label>

//           {/* Impact */}
//           <label className="block text-sm font-medium text-gray-700">
//             How do migraines impact your daily activities?
//             <select
//               {...register("migraineImpact", {
//                 required: "This field is required",
//               })}
//               className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border border-gray-300 rounded-md uppercase text-sm ${
//                 errors.migraineImpact ? "border-red-500" : ""
//               }`}
//               defaultValue=""
//             >
//               <option value="">Select impact</option>
//               <option value="Unable to work or perform normal tasks">
//                 Unable to work or perform normal tasks
//               </option>
//               <option value="Reduced productivity">Reduced productivity</option>
//               <option value="Minimal impact">Minimal impact</option>
//             </select>
//             {errors.migraineImpact && (
//               <span className="text-red-500 text-sm">
//                 {errors.migraineImpact.message}
//               </span>
//             )}
//           </label>

//           {/* Treatment */}
//           <label className="block text-sm font-medium text-gray-700">
//             Have you received medical treatment for migraines?
//             <select
//               {...register("migraineImpactTreatment", {
//                 required: "This field is required",
//               })}
//               className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border border-gray-300 rounded-md uppercase text-sm ${
//                 errors.migraineImpactTreatment ? "border-red-500" : ""
//               }`}
//               defaultValue=""
//             >
//               <option value="">Select impact</option>
//               <option value="yes">Yes</option>
//               <option value="no">No</option>
//             </select>
//             {errors.migraineImpactTreatment && (
//               <span className="text-red-500 text-sm">
//                 {errors.migraineImpactTreatment.message}
//               </span>
//             )}
//           </label>

//           {hasReceivedMedicalTreatment === "yes" && (
//             <>
//               {/* Visit Dates */}
//               <label className="block text-sm font-medium text-gray-700">
//                 Dates of medical visits
//                 <input
//                   type="date"
//                   placeholder="MM/DD/YYYY"
//                   {...register("medicalVisitDates", {
//                     required: "This field is required",
//                   })}
//                   className={`mt-1 block w-full p-2 border dark:bg-white dark:border-black dark:text-black uppercase border-gray-300 rounded-md text-sm
//                     [appearance:auto]
//                     [&::-webkit-calendar-picker-indicator]:bg-transparent
//                     [&::-webkit-calendar-picker-indicator]:cursor-pointer
//                     [&::-webkit-calendar-picker-indicator]:opacity-100
//                     dark:[&::-webkit-calendar-picker-indicator]:invert ${
//                       errors.medicalVisitDates ? "border-red-500" : ""
//                     }`}
//                 />
//                 {errors.medicalVisitDates && (
//                   <span className="text-red-500 text-sm">
//                     {errors.medicalVisitDates.message}
//                   </span>
//                 )}
//               </label>

//               {/* Details */}
//               <label className="block text-sm font-medium text-gray-700">
//                 Please provide details
//                 <textarea
//                   {...register("details", {
//                     required: "This field is required",
//                   })}
//                   className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black uppercase border border-gray-300 rounded-md text-sm h-32 resize-none ${
//                     errors.details ? "border-red-500" : ""
//                   }`}
//                   placeholder="Include any relevant information or context."
//                 />
//                 {errors.details && (
//                   <span className="text-red-500 text-sm">
//                     {errors.details.message}
//                   </span>
//                 )}
//               </label>
//             </>
//           )}

//           <div className="flex justify-center gap-4 mt-6">
//             <Link
//               to="#"
//               className="bg-white text-blue-800 px-6 py-2 border border-blue-800 rounded-md hover:bg-gray-100 w-[150px] md:w-[200px] text-center font-semibold"
//               onClick={() => window.history.back()}
//             >
//               Back
//             </Link>

//             <button
//               type="submit"
//               className="bg-[#B31942] uppercase text-white px-6 py-2 rounded-md hover:bg-[#aa2b4d] focus:outline-none focus:ring-2 focus:ring-red-500 w-[150px] md:w-[200px] font-semibold"
//             >
//               Continue
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default Migraine;

import React from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { useEffect, useRef, useState } from "react";
import Lottie from "lottie-react";
import { Play, Pause } from "lucide-react";
import useCategoryNavigation from "../../../hooks/useCategoryNavigation";
import { useSelector } from "react-redux";
import backgroundMusic from "../../../henas_voice/Migraine_Headache_Claim_Information_henna.mp3";
import audioWave from "../../../../public/Voice.json";

const Migraine = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();
  const { navigateToNextCategory } = useCategoryNavigation();
  const selectedCategories = useSelector(
    (state) => state.issueSlice.selectedCategories
  );
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(null);

  const hasReceivedMedicalTreatment = watch("migraineImpactTreatment");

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

  // Update state when audio finishes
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
    localStorage.setItem("migraine", JSON.stringify(data));
    if (audioRef.current) {
      audioRef.current.pause();
    }

    const currentCategoryIndex = selectedCategories.indexOf(
      "Migraine & Headache Claim Information"
    );

    if (currentCategoryIndex !== -1) {
      if (selectedCategories[currentCategoryIndex + 1]) {
        const nextCategory = selectedCategories[currentCategoryIndex + 1];
        navigateToNextCategory(nextCategory);
      } else {
        navigateToNextCategory("");
      }
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-[85vh] bg-white dark:bg-white pt-14 pb-10 p-4 mx-auto md:pt-0">
      {/* FIXED: Removed loop and added onEnded */}
      <audio ref={audioRef} src={backgroundMusic} onEnded={handleAudioEnded} />

      {/* Header */}
      <div className="flex flex-col items-center bg-[#0A3161] p-8 rounded-md md:max-w-4xl w-full mx-auto mb-10 mt-20 md:pt-10">
        <div className="md:w-28 md:h-28 mb-4">
          <img
            src="https://i.ibb.co.com/VpQtPVqF/Group-1597882744.png"
            alt="Migraine Logo"
            className="w-full h-full object-contain"
          />
        </div>
        <h1 className="text-xl md:text-[24px] font-semibold text-center text-white">
          Migraine & Headache <br /> Claim Information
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
        {/* Frequency */}
        <div className="mb-6">
          <label className="block text-gray-900 dark:text-gray-900 font-semibold mb-2">
            HOW OFTEN DO YOUR MIGRAINES OCCUR?
          </label>
          <select
            {...register("migraineFrequency", {
              required: "This field is required",
            })}
            className={`mt-1 block w-full p-2 dark:bg-white dark:border-gray-600 dark:text-gray-900 border uppercase border-gray-300 rounded-md text-sm text-gray-700 ${
              errors.migraineFrequency ? "border-red-500" : ""
            }`}
            defaultValue=""
          >
            <option value="" disabled>
              Select frequency
            </option>
            <option value="1-2 times per month">1-2 TIMES PER MONTH</option>
            <option value="3-4 times per month">3-4 TIMES PER MONTH</option>
            <option value="5-6 times per month">5-6 TIMES PER MONTH</option>
            <option value="6+ times per month">6+ TIMES PER MONTH</option>
          </select>
          {errors.migraineFrequency && (
            <p className="text-red-500 text-sm mt-1">
              {errors.migraineFrequency.message}
            </p>
          )}
        </div>

        {/* Duration */}
        <div className="mb-6">
          <label className="block text-gray-900 dark:text-gray-900 font-semibold mb-2">
            HOW LONG DO YOUR MIGRAINES TYPICALLY LAST?
          </label>
          <select
            {...register("migraineDuration", {
              required: "This field is required",
            })}
            className={`mt-1 block w-full p-2 dark:bg-white dark:border-gray-600 dark:text-gray-900 border uppercase border-gray-300 rounded-md text-sm text-gray-700 ${
              errors.migraineDuration ? "border-red-500" : ""
            }`}
            defaultValue=""
          >
            <option value="" disabled>
              Select duration
            </option>
            <option value="Less than 1 hour">LESS THAN 1 HOUR</option>
            <option value="1-4 hours">1-4 HOURS</option>
            <option value="4-24 hours">4-24 HOURS</option>
            <option value="More than 24 hours">MORE THAN 24 HOURS</option>
          </select>
          {errors.migraineDuration && (
            <p className="text-red-500 text-sm mt-1">
              {errors.migraineDuration.message}
            </p>
          )}
        </div>

        {/* Symptoms */}
        <div className="mb-6">
          <label className="block text-gray-900 dark:text-gray-900 font-semibold mb-2">
            DO YOUR MIGRAINES CAUSE ANY OF THE FOLLOWING SYMPTOMS?
          </label>
          <select
            {...register("migraineSymptoms", {
              required: "This field is required",
            })}
            className={`mt-1 block w-full p-2 dark:bg-white dark:border-gray-600 dark:text-gray-900 border uppercase border-gray-300 rounded-md text-sm text-gray-700 ${
              errors.migraineSymptoms ? "border-red-500" : ""
            }`}
            defaultValue=""
          >
            <option value="" disabled>
              Select symptoms
            </option>
            <option value="Sensitivity to light or sound">
              SENSITIVITY TO LIGHT OR SOUND
            </option>
            <option value="Nausea or vomiting">NAUSEA OR VOMITING</option>
            <option value="Vision changes">VISION CHANGES</option>
            <option value="Other">OTHER</option>
          </select>
          {errors.migraineSymptoms && (
            <p className="text-red-500 text-sm mt-1">
              {errors.migraineSymptoms.message}
            </p>
          )}
        </div>

        {/* Impact */}
        <div className="mb-6">
          <label className="block text-gray-900 dark:text-gray-900 font-semibold mb-2">
            HOW DO MIGRAINES IMPACT YOUR DAILY ACTIVITIES?
          </label>
          <select
            {...register("migraineImpact", {
              required: "This field is required",
            })}
            className={`mt-1 block w-full p-2 dark:bg-white dark:border-gray-600 dark:text-gray-900 border uppercase border-gray-300 rounded-md text-sm text-gray-700 ${
              errors.migraineImpact ? "border-red-500" : ""
            }`}
            defaultValue=""
          >
            <option value="" disabled>
              Select impact
            </option>
            <option value="Unable to work or perform normal tasks">
              UNABLE TO WORK OR PERFORM NORMAL TASKS
            </option>
            <option value="Reduced productivity">REDUCED PRODUCTIVITY</option>
            <option value="Minimal impact">MINIMAL IMPACT</option>
          </select>
          {errors.migraineImpact && (
            <p className="text-red-500 text-sm mt-1">
              {errors.migraineImpact.message}
            </p>
          )}
        </div>

        {/* Treatment */}
        <div className="mb-6">
          <label className="block text-gray-900 dark:text-gray-900 font-semibold mb-2">
            HAVE YOU RECEIVED MEDICAL TREATMENT FOR MIGRAINES?
          </label>
          <select
            {...register("migraineImpactTreatment", {
              required: "This field is required",
            })}
            className={`mt-1 block w-full p-2 dark:bg-white dark:border-gray-600 dark:text-gray-900 border uppercase border-gray-300 rounded-md text-sm text-gray-700 ${
              errors.migraineImpactTreatment ? "border-red-500" : ""
            }`}
            defaultValue=""
          >
            <option value="" disabled>
              Select an option
            </option>
            <option value="yes">YES</option>
            <option value="no">NO</option>
          </select>
          {errors.migraineImpactTreatment && (
            <p className="text-red-500 text-sm mt-1">
              {errors.migraineImpactTreatment.message}
            </p>
          )}
        </div>

        {/* Conditional Fields */}
        {hasReceivedMedicalTreatment === "yes" && (
          <>
            <div className="mb-6">
              <label className="block text-gray-900 dark:text-gray-900 font-semibold mb-2">
                DATES OF MEDICAL VISITS
              </label>
              <input
                type="date"
                {...register("medicalVisitDates", {
                  required: "This field is required",
                })}
                className={`mt-1 block w-full p-2 dark:bg-white dark:border-gray-600 dark:text-gray-900 border border-gray-300 uppercase rounded-md text-sm text-gray-700 [appearance:auto] [&::-webkit-calendar-picker-indicator]:bg-transparent [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-100 dark:[&::-webkit-calendar-picker-indicator]:invert ${
                  errors.medicalVisitDates ? "border-red-500" : ""
                }`}
              />
              {errors.medicalVisitDates && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.medicalVisitDates.message}
                </p>
              )}
            </div>

            <div className="mb-6">
              <label className="block text-gray-900 dark:text-gray-900 font-semibold mb-2">
                PLEASE PROVIDE DETAILS
              </label>
              <textarea
                {...register("details", {
                  required: "This field is required",
                })}
                className={`mt-1 block w-full p-2 dark:bg-white dark:border-gray-600 dark:text-gray-900 border uppercase border-gray-300 rounded-md text-sm text-gray-700 h-32 resize-none ${
                  errors.details ? "border-red-500" : ""
                }`}
                placeholder="Include any relevant information or context."
              />
              {errors.details && (
                <p className="text-red-500 text-sm mt-1">
                  {errors.details.message}
                </p>
              )}
            </div>
          </>
        )}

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

export default Migraine;
