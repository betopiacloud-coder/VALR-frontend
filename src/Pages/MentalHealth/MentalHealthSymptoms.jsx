// import React, { useState, useEffect, useRef } from "react";
// import mentalLogo from "../../../src/assets/mental_health_logo.png";
// import { Link, useNavigate } from "react-router-dom";
// import { useForm } from "react-hook-form";
// import Lottie from "lottie-react";
// import { Play, Pause } from "lucide-react";

// import backgroundMusic from "../../../src/henas_voice/hannah_mental_health_section_checkbox.mp3";
// import audioWave from "../../../public/Voice.json";

// const MentalHealthSymptoms = () => {
//   const navigate = useNavigate();
//   const audioRef = useRef(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [audioError, setAudioError] = useState(null);

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     defaultValues: {
//       symptoms: {},
//     },
//   });

//   const [submittedData, setSubmittedData] = useState(null);

//   const symptomQuestions = [
//     "Do You Have A Hard Time Motivating Yourself?",
//     "Do Daily Tasks Feel Like Chores To You?",
//     "Do You Have A Hard Time Getting Out Of Bed In The Morning?",
//     "Do You Tend To Procrastinate?",
//     "Do You Isolate Yourself And Prefer To Be Alone?",
//     "Do You Feel Like Going Out In Public?",
//     "Do You Look For Exits And Entrances When Out In Public?",
//     "Do You Feel Like You Are Always On Guard And Wary Of Other People?",
//     "Do You Have A Hard Time Sleeping / Feeling Like Your Brain Is Always Racing, Never Relaxed?",
//     "Do You Have Nightmares?",
//     "Do You Feel Like You Are Always Exhausted And In A Foggy State Due To That?",
//     "Do You Get Irritable Due To This?",
//     "Do You Tend To Snap Easily?",
//     "Do You Have Little To No Patience?",
//     "Do You Avoid People Due To This?",
//     "Do You Ever Use Substances To Cope With Your Mental Health? (Alcohol, Drugs, Smoking)",
//     "Do You Ever Feel Like A Burden To Your Family?",
//     "Do You Ever Wonder Why You Are Still Here Or Question Your Purpose?",
//     "Do You Feel Like You Deal With That You Want To Add?",
//   ];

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

//   const onSubmit = (data) => {
//     if (audioRef.current) audioRef.current.pause();

//     const responses = symptomQuestions.reduce((acc, question, index) => {
//       const answer = data.symptoms[`question${index}`] || "Not answered";
//       const key = question.replace(/\W/g, "_").toLowerCase().slice(0, 20);
//       acc[key] = answer;
//       return acc;
//     }, {});

//     localStorage.setItem("mental_health_symptoms", JSON.stringify(responses));
//     setSubmittedData(data.symptoms);
//     navigate("/mental_health_indicators");
//   };

//   return (
//     <div className="flex justify-center items-center min-h-[85vh] md:min-h-screen bg-gray-100 pt-14 pb-10 md:pt-32">
//       <audio
//         ref={audioRef}
//         src={backgroundMusic}
//         loop={false}
//         onEnded={handleAudioEnded}
//       />

//       <div className="md:p-6 p-2 rounded-lg w-full max-w-4xl flex flex-col justify-between">
//         <div className="bg-[#002B5C] w-full rounded-lg p-6 mb-6 flex flex-col items-center mt-20 md:pt-0 relative">
//           <div className="w-52 h-52 bg-purple-600 rounded-full flex items-center justify-center mb-3">
//             <img
//               src={mentalLogo}
//               alt="Mental Health Logo"
//               className="w-32 h-32 object-cover"
//             />
//           </div>
//           <h1 className="text-white text-2xl font-medium mt-2">
//             Mental Health
//           </h1>
//         </div>

//         <div className="flex justify-end mb-4 px-1 md:px-0">
//           <button
//             type="button"
//             onClick={toggleAudio}
//             className="flex items-center gap-2 py-2 text-white rounded-lg transition-colors"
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
//                 {audioError && (
//                   <span className="ml-2 text-sm text-gray-500 font-normal">
//                     {audioError}
//                   </span>
//                 )}
//               </>
//             )}
//           </button>
//         </div>

//         <form
//           onSubmit={handleSubmit(onSubmit)}
//           className="space-y-4 flex-grow mt-5 px-1 md:px-0"
//         >
//           {symptomQuestions.map((question, index) => (
//             <div
//               key={index}
//               className="p-4 border border-gray-300 rounded-lg bg-gray-50 shadow-sm"
//             >
//               <label className="block text-sm font-medium text-gray-700">
//                 {question}
//                 <div className="mt-1 flex items-center space-x-4">
//                   <div className="flex items-center">
//                     <input
//                       type="radio"
//                       {...register(`symptoms.question${index}`, {
//                         required: "Required",
//                       })}
//                       value="yes"
//                       className={`w-4 h-4 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 ${errors.symptoms?.[`question${index}`] ? "border-red-500" : ""}`}
//                     />
//                     <span className="ml-2">Yes</span>
//                   </div>
//                   <div className="flex items-center">
//                     <input
//                       type="radio"
//                       {...register(`symptoms.question${index}`, {
//                         required: "Required",
//                       })}
//                       value="no"
//                       className={`w-4 h-4 border-gray-300 rounded focus:ring-2 focus:ring-blue-500 ${errors.symptoms?.[`question${index}`] ? "border-red-500" : ""}`}
//                     />
//                     <span className="ml-2">No</span>
//                   </div>
//                 </div>
//                 {errors.symptoms?.[`question${index}`] && (
//                   <span className="text-red-500 text-xs italic">
//                     This selection is required
//                   </span>
//                 )}
//               </label>
//             </div>
//           ))}

//           <div className="flex justify-center gap-4 md:mt-20 mt-10 md:pb-0 items-center">
//             <div className="w-[165px] md:w-[200px]">
//               <button
//                 type="button"
//                 onClick={() => window.history.back()}
//                 className="w-full block text-center bg-white text-blue-800 py-2 border border-blue-800 rounded-md hover:bg-gray-100 font-semibold uppercase"
//               >
//                 Back
//               </button>
//             </div>

//             <div className="w-[150px] md:w-[200px]">
//               <button
//                 type="submit"
//                 className="w-full bg-[#B31942] text-white uppercase py-2 rounded-md hover:bg-[#aa2b4d] font-semibold shadow-md"
//               >
//                 Continue
//               </button>
//             </div>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default MentalHealthSymptoms;

import mentalLogo from "../../../src/assets/mental_health_logo.png";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";
import { useState, useEffect, useRef } from "react";
import Lottie from "lottie-react";
import { Play, Pause } from "lucide-react";

import backgroundMusic from "../../../src/henas_voice/hannah_mental_health_section_checkbox.mp3";
import audioWave from "../../../public/Voice.json";

const MentalHealthSymptoms = () => {
  const navigate = useNavigate();
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      symptoms: {},
    },
  });

  const symptomQuestions = [
    "Do You Have A Hard Time Motivating Yourself?",
    "Do Daily Tasks Feel Like Chores To You?",
    "Do You Have A Hard Time Getting Out Of Bed In The Morning?",
    "Do You Tend To Procrastinate?",
    "Do You Isolate Yourself And Prefer To Be Alone?",
    "Do You Feel Like Going Out In Public?",
    "Do You Look For Exits And Entrances When Out In Public?",
    "Do You Feel Like You Are Always On Guard And Wary Of Other People?",
    "Do You Have A Hard Time Sleeping / Feeling Like Your Brain Is Always Racing, Never Relaxed?",
    "Do You Have Nightmares?",
    "Do You Feel Like You Are Always Exhausted And In A Foggy State Due To That?",
    "Do You Get Irritable Due To This?",
    "Do You Tend To Snap Easily?",
    "Do You Have Little To No Patience?",
    "Do You Avoid People Due To This?",
    "Do You Ever Use Substances To Cope With Your Mental Health? (Alcohol, Drugs, Smoking)",
    "Do You Ever Feel Like A Burden To Your Family?",
    "Do You Ever Wonder Why You Are Still Here Or Question Your Purpose?",
    "Do You Feel Like You Deal With That You Want To Add?",
  ];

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

  const onSubmit = (data) => {
    if (audioRef.current) audioRef.current.pause();

    const responses = symptomQuestions.reduce((acc, question, index) => {
      const answer = data.symptoms[`question${index}`] || "Not answered";
      const key = question.replace(/\W/g, "_").toLowerCase().slice(0, 30);
      acc[key] = answer;
      return acc;
    }, {});

    localStorage.setItem("mental_health_symptoms", JSON.stringify(responses));
    navigate("/mental_health_indicators");
  };

  return (
    <div className="flex justify-center items-center min-h-[85vh] mt-10 md:mt-0">
      <div className="p-2 md:p-0 rounded-lg w-full max-w-4xl flex flex-col justify-between">
        {/* Audio Element */}
        <audio
          ref={audioRef}
          src={backgroundMusic}
          onEnded={handleAudioEnded}
        />

        {/* Header Section */}
        <div className="bg-[#002B5C] w-full rounded-lg p-6 mb-6 flex flex-col items-center mt-20 md:pt-0">
          <div className="w-52 h-52 bg-purple-600 rounded-full flex items-center justify-center mb-3 md:mt-5">
            <img
              src={mentalLogo}
              alt="Mental Health Logo"
              className="w-32 h-32 object-cover"
            />
          </div>
          <h1 className="text-white text-2xl font-medium mt-2">
            Mental Health
          </h1>
        </div>

        {/* Play/Pause Button */}
        <div className="flex justify-end mb-6">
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
                  <span className="ml-2 text-sm text-gray-600">
                    {audioError}
                  </span>
                )}
              </>
            )}
          </button>
        </div>

        {/* Form Section */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4 flex-grow md:mt-10 px-1 md:px-0"
        >
          {symptomQuestions.map((question, index) => (
            <div
              key={index}
              className="p-4 border border-gray-300 rounded-lg bg-white shadow-sm"
            >
              <label className="block text-sm font-medium text-gray-700 mb-3">
                {question}
              </label>
              <div className="flex items-center space-x-8">
                <div className="flex items-center">
                  <input
                    type="radio"
                    id={`yes-${index}`}
                    value="yes"
                    {...register(`symptoms.question${index}`, {
                      required: "This question is required",
                    })}
                    className="w-5 h-5 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <label
                    htmlFor={`yes-${index}`}
                    className="ml-3 text-sm font-medium text-gray-700"
                  >
                    Yes
                  </label>
                </div>
                <div className="flex items-center">
                  <input
                    type="radio"
                    id={`no-${index}`}
                    value="no"
                    {...register(`symptoms.question${index}`, {
                      required: "This question is required",
                    })}
                    className="w-5 h-5 text-blue-600 border-gray-300 focus:ring-blue-500"
                  />
                  <label
                    htmlFor={`no-${index}`}
                    className="ml-3 text-sm font-medium text-gray-700"
                  >
                    No
                  </label>
                </div>
              </div>
              {errors.symptoms?.[`question${index}`] && (
                <p className="text-red-500 text-sm mt-2">
                  {errors.symptoms[`question${index}`].message}
                </p>
              )}
            </div>
          ))}

          {/* Buttons Section */}
          <div className="flex justify-center gap-4 mt-20 md:pb-0 items-center">
            <div className="w-[165px] md:w-[200px]">
              <Link
                onClick={() => window.history.back()}
                className="w-full block text-center bg-white text-blue-800 py-2 border border-blue-800 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 font-semibold"
              >
                Back
              </Link>
            </div>

            <div className="w-[150px] md:w-[200px]">
              <button
                type="submit"
                className="w-full bg-[#B31942] text-white uppercase py-2 rounded-md hover:bg-[#aa2b4d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 font-semibold"
              >
                Continue
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default MentalHealthSymptoms;
