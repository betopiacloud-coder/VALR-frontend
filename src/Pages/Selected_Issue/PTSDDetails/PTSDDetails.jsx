// import React from "react";
// import { useForm, useFieldArray, useWatch } from "react-hook-form";
// import { Plus, Trash2 } from "lucide-react";
// import { useNavigate } from "react-router";
// import { useEffect, useRef, useState } from "react";
// import Lottie from "lottie-react";
// import { Play, Pause } from "lucide-react";
// import backgroundMusic from "../../../henas_voice/hannah_ptsd_claim_information_sensitive.mp3";
// import audioWave from "../../../../public/Voice.json";

// import PTSDOthers from "./PTSDOthers";
// import OfficialReportSection from "./OfficialReportSection";
// import TreatmentInformation from "./TreatmentInformation";
// import PTSDEvidence from "./PTSDEvidence";

// const PTSDDetails = () => {
//   const audioRef = useRef(null);
//   const [isPlaying, setIsPlaying] = useState(false);
//   const [audioError, setAudioError] = useState(null);
//   const {
//     register,
//     control,
//     watch,
//     setValue,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     defaultValues: {
//       combat_tramatic_event: false,
//       personal_traumatic_event_mst_no: false,
//       personal_traumatic_event_mst_yes: false,
//       other_traumatic_event: false,

//       traumaticEventDetails: [],

//       was_an_official_report_field_YES: false,
//       was_an_official_report_field_NO: false,
//       was_an_official_report_field_RESTRICTED: false,
//       was_an_official_report_field_UNRESTRICTED: false,
//       was_an_official_report_field_NEITHER: false,
//       was_an_official_report_field_POLICE_REPORT: false,
//       iii_11_police_report_descrption: "",
//       was_an_official_report_field_OTHER: false,
//       iii_11_other_description: "",

//       // Treatment Information Defaults
//       have_you_received_treatment_related_to_the_impact_of_the_traumatic_event_listed_in_item_9a:
//         "",
//       private_helathcare_provider: false,
//       va_vet_center: false,
//       community_care: false,
//       va_medical_center_and_community_based_outpatient_clinics: false,
//       department_of_defense_military_treatment_facility: false,
//       treatmentEvents: [],

//       // Evidence Sources Defaults
//       a_rape_crisis_center_or_center_for_domestic_abuse: false,
//       a_counseling_facility_or_health_clinic: false,
//       family_members_or_roommates: false,
//       a_faculty_member: false,
//       civilian_police_reports: false,
//       medical_reports_from_civilian_physicians: false,
//       a_chaplain_or_clergy: false,
//       fellow_service_member: false,
//       personal_diaries_or_journals: false,
//       none: false,
//       other_specify_below: false,
//       iii_12_other_description: "",
//       traumaticEventDetails: [],
//     },
//     mode: "onChange",
//   });

//   const navigate = useNavigate();
//   const { fields, append, remove } = useFieldArray({
//     control,
//     name: "traumaticEventDetails",
//   });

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

//   const handleAudioEnded = () => setIsPlaying(false);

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
//         .catch(() => setAudioError("Failed to play audio."));
//     }
//   };

//   const watchedEvents = useWatch({
//     control,
//     name: [
//       "combat_tramatic_event",
//       "personal_traumatic_event_mst_no",
//       "personal_traumatic_event_mst_yes",
//       "other_traumatic_event",
//     ],
//   });

//   const hasAnyEventSelected = watchedEvents?.some(Boolean);

//   const addEvent = () => {
//     if (fields.length < 6) {
//       append({ description: "", location: "", month: "", year: "" });
//     }
//   };

//   const onSubmit = (data) => {
//     if (audioRef.current) audioRef.current.pause();
//     const finalData = {
//       savedAt: new Date().toISOString(),

//       // === Event Types ===
//       combat_tramatic_event: data.combat_tramatic_event || false,
//       personal_traumatic_event_mst_no:
//         data.personal_traumatic_event_mst_no || false,
//       personal_traumatic_event_mst_yes:
//         data.personal_traumatic_event_mst_yes || false,
//       other_traumatic_event: data.other_traumatic_event || false,

//       // === Dynamic Events ===
//       ...(data.traumaticEventDetails || []).reduce((acc, event, i) => {
//         const n = i + 1;
//         if (event.description)
//           acc[`brief_description_of_the_traumatic_events_number_${n}`] =
//             event.description;
//         if (event.location)
//           acc[`location_of_the_traumatic_events_number_${n}`] = event.location;
//         if (event.date)
//           acc[`dates_the_traumatic_events_occured_year_number_${n}`] =
//             event.date;
//         return acc;
//       }, {}),

//       // === Official Report ===
//       was_an_official_report_field_YES:
//         data.was_an_official_report_field_YES || false,
//       was_an_official_report_field_NO:
//         data.was_an_official_report_field_NO || false,
//       was_an_official_report_field_RESTRICTED:
//         data.was_an_official_report_field_RESTRICTED || false,
//       was_an_official_report_field_UNRESTRICTED:
//         data.was_an_official_report_field_UNRESTRICTED || false,
//       was_an_official_report_field_NEITHER:
//         data.was_an_official_report_field_NEITHER || false,
//       was_an_official_report_field_POLICE_REPORT:
//         data.was_an_official_report_field_POLICE_REPORT || false,
//       iii_11_police_report_descrption:
//         data.iii_11_police_report_descrption || "",
//       was_an_official_report_field_OTHER:
//         data.was_an_official_report_field_OTHER || false,
//       iii_11_other_description: data.iii_11_other_description || "",

//       increased_decreased_visits_to_a_healthcare_professional_counselor_or_treatment_facility_checkbox:
//         data.increased_decreased_visits_to_a_healthcare_professional_counselor_or_treatment_facility_checkbox ||
//         false,
//       request_for_a_change_in_occupational_series_or_duty_assignment_checkbox:
//         data.request_for_a_change_in_occupational_series_or_duty_assignment_checkbox ||
//         false,
//       behavioral_changes_experienced_following_the_traumatic_event_1:
//         data.behavioral_changes_experienced_following_the_traumatic_event_1 ||
//         false,
//       behavioral_changes_experienced_following_the_traumatic_event_2:
//         data.behavioral_changes_experienced_following_the_traumatic_event_2 ||
//         false,
//       behavioral_changes_experienced_following_the_traumatic_event_3:
//         data.behavioral_changes_experienced_following_the_traumatic_event_3 ||
//         false,
//       behavioral_changes_experienced_following_the_traumatic_event_4:
//         data.behavioral_changes_experienced_following_the_traumatic_event_4 ||
//         false,
//       behavioral_changes_experienced_following_the_traumatic_event_5:
//         data.behavioral_changes_experienced_following_the_traumatic_event_5 ||
//         false,
//       behavioral_changes_experienced_following_the_traumatic_event_6:
//         data.behavioral_changes_experienced_following_the_traumatic_event_6 ||
//         false,
//       behavioral_changes_experienced_following_the_traumatic_event_7:
//         data.behavioral_changes_experienced_following_the_traumatic_event_7 ||
//         false,
//       behavioral_changes_experienced_following_the_traumatic_event_8:
//         data.behavioral_changes_experienced_following_the_traumatic_event_8 ||
//         false,
//       pregnancy_tests_arround_the_time_of_the_traumatic_event:
//         data.pregnancy_tests_arround_the_time_of_the_traumatic_event || false,
//       tests_for_sexually_transmitted_infections:
//         data.tests_for_sexually_transmitted_infections || false,
//       economic_or_social_behavioral_changes:
//         data.economic_or_social_behavioral_changes || false,
//       changes_in_or_breakup_of_a_significant_relationship:
//         data.changes_in_or_breakup_of_a_significant_relationship || false,

//       // Input Values
//       increased_decreased_visits_to_a_healthcare_professional_counselor_or_treatment_facility:
//         data.increased_decreased_visits_to_a_healthcare_professional_counselor_or_treatment_facility ||
//         "",
//       request_for_a_change_in_occupational_series_or_duty_assignment:
//         data.request_for_a_change_in_occupational_series_or_duty_assignment ||
//         "",
//       increased_decreased_use_of_leave:
//         data.increased_decreased_use_of_leave || "",
//       changes_in_performance_or_performance_evaluations:
//         data.changes_in_performance_or_performance_evaluations || "",
//       episodes_of_depression_panic_attacks_or_anxiety:
//         data.episodes_of_depression_panic_attacks_or_anxiety || "",
//       increaseddecreased_use_of_prescription_medications:
//         data.increaseddecreased_use_of_prescription_medications || "",
//       increaseddecreased_use_of_overthe_counter_medications:
//         data.increaseddecreased_use_of_overthe_counter_medications || "",
//       increaseddecreased_use_of_alcohol_or_drugs:
//         data.increaseddecreased_use_of_alcohol_or_drugs || "",
//       disciplinary_or_legal_difficulties:
//         data.disciplinary_or_legal_difficulties || "",
//       changes_in_eating_habits_such_as_overeating_or_undereating_or_significant_changes_in_weight:
//         data.changes_in_eating_habits_such_as_overeating_or_undereating_or_significant_changes_in_weight ||
//         "",
//       pregnancy_tests_around_the_time_of_the_traumatic_events:
//         data.pregnancy_tests_around_the_time_of_the_traumatic_events || "",
//       testss_for_sexually_transmitted_infections:
//         data.testss_for_sexually_transmitted_infections || "",
//       economics_or_social_behavioral_changes:
//         data.economics_or_social_behavioral_changes || "",
//       changes_in_or_breakup_of_a_significant_relationships:
//         data.changes_in_or_breakup_of_a_significant_relationships || "",

//       // === Treatment ===
//       have_you_received_treatment_related_to_the_impact_of_the_traumatic_event_listed_in_item_9a_1:
//         data.have_you_received_treatment_related_to_the_impact_of_the_traumatic_event_listed_in_item_9a ===
//         "yes",
//       have_you_received_treatment_related_to_the_impact_of_the_traumatic_event_listed_in_item_9a_2:
//         data.have_you_received_treatment_related_to_the_impact_of_the_traumatic_event_listed_in_item_9a ===
//         "no",
//       private_helathcare_provider: data.private_helathcare_provider || false,
//       va_vet_center: data.va_vet_center || false,
//       community_care: data.community_care || false,
//       va_medical_center_and_community_based_outpatient_clinics:
//         data.va_medical_center_and_community_based_outpatient_clinics || false,
//       department_of_defense_military_treatment_facility:
//         data.department_of_defense_military_treatment_facility || false,

//       ...(data.traumaticEventDetails || []).reduce((acc, event, i) => {
//         const n = i + 1;

//         if (event.description?.trim()) {
//           acc[`brief_description_of_the_traumatic_events_number_${n}`] =
//             event.description.trim();
//         }
//         if (event.location?.trim()) {
//           acc[`location_of_the_traumatic_events_number_${n}`] =
//             event.location.trim();
//         }
//         if (event.month?.trim()) {
//           acc[`dates_the_traumatic_events_occured_month_number_${n}`] =
//             event.month.trim();
//         }
//         if (
//           event.year !== undefined &&
//           event.year !== null &&
//           event.year !== ""
//         ) {
//           acc[`dates_the_traumatic_events_occured_year_number_${n}`] =
//             event.year;
//         }

//         return acc;
//       }, {}),

//       a_rape_crisis_center_or_center_for_domestic_abuse:
//         data.a_rape_crisis_center_or_center_for_domestic_abuse || false,
//       a_counseling_facility_or_health_clinic:
//         data.a_counseling_facility_or_health_clinic || false,
//       family_members_or_roommates: data.family_members_or_roommates || false,
//       a_faculty_member: data.a_faculty_member || false,
//       civilian_police_reports: data.civilian_police_reports || false,
//       medical_reports_from_civilian_physicians:
//         data.medical_reports_from_civilian_physicians || false,
//       a_chaplain_or_clergy: data.a_chaplain_or_clergy || false,
//       fellow_service_member: data.fellow_service_member || false,
//       personal_diaries_or_journals: data.personal_diaries_or_journals || false,
//       none: data.none || false,
//       other_specify_below: data.other_specify_below || false,
//       iii_12_other_description: data.iii_12_other_description || "",
//     };

//     localStorage.setItem("ptsdDetailsInfo", JSON.stringify(finalData));
//     navigate("/gulf_war_location");
//   };

//   return (
//     <form
//       onSubmit={handleSubmit(onSubmit)}
//       className="min-h-screen bg-gray-50 md:pt-40 py-10 px-4"
//     >
//       <audio ref={audioRef} src={backgroundMusic} onEnded={handleAudioEnded} />

//       <div className="max-w-4xl mx-auto space-y-12">
//         <div className="text-start">
//           <h1 className="text-4xl font-bold text-[#0B2A52]">
//             PTSD Claim Information
//           </h1>
//           <p className="text-gray-600 mt-2">
//             All data saved only when you click Continue
//           </p>

//           <div className="flex justify-end -mb-8">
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
//         </div>

//         {/* Traumatic Event Types */}
//         <div className="bg-white rounded-2xl shadow-lg border p-8">
//           <h2 className="text-2xl font-bold text-[#0B2A52]">
//             Type of Traumatic Event(s)
//           </h2>
//           <p className="text-base py-5 dark:text-gray-900 text-gray-900">
//             SELECT THE TYPE OF IN-SERVICE TRAUMATIC EVENT(S) YOU EXPERIENCED{" "}
//             <br />
//             (Check more than one, if applicable)
//           </p>
//           <div className="space-y-4">
//             {[
//               {
//                 name: "combat_tramatic_event",
//                 label: "Combat Traumatic Event(s)",
//               },
//               {
//                 name: "personal_traumatic_event_mst_no",
//                 label: "Personal Trauma (Non-MST)",
//               },
//               {
//                 name: "personal_traumatic_event_mst_yes",
//                 label: "Military Sexual Trauma (MST)",
//               },
//               {
//                 name: "other_traumatic_event",
//                 label: "Other Traumatic Event(s)",
//               },
//             ].map((item) => (
//               <label
//                 key={item.name}
//                 className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition"
//               >
//                 <input
//                   type="checkbox"
//                   {...register(item.name)}
//                   className="w-6 h-6 text-[#0B2A52] rounded focus:ring-[#0B2A52]"
//                 />
//                 <span className="ml-4 font-medium text-gray-800">
//                   {item.label}
//                 </span>
//               </label>
//             ))}
//           </div>
//         </div>

//         {/* Dynamic Event Details */}
//         {hasAnyEventSelected && (
//           <div className="space-y-6">
//             <div className="flex justify-between items-center">
//               <h2 className="text-2xl font-bold text-[#0B2A52]">
//                 Event Details (Up to 6)
//               </h2>
//               {fields.length < 6 && (
//                 <button
//                   type="button"
//                   onClick={addEvent}
//                   className="flex items-center gap-2 px-6 py-3 bg-[#0B2A52] text-white rounded-lg hover:bg-[#091f3d] transition font-medium"
//                 >
//                   <Plus size={20} /> Add Event ({fields.length}/6)
//                 </button>
//               )}
//             </div>

//             {fields.map((field, i) => (
//               <div
//                 key={field.id}
//                 className="bg-white rounded-2xl shadow-md border p-6"
//               >
//                 <div className="flex justify-between items-center mb-4">
//                   <h3 className="text-xl font-bold text-[#0B2A52]">
//                     Traumatic Event #{i + 1}
//                   </h3>
//                   <button
//                     type="button"
//                     onClick={() => remove(i)}
//                     className="text-red-600 hover:text-red-800"
//                   >
//                     <Trash2 size={22} />
//                   </button>
//                 </div>
//                 <div className="space-y-4">
//                   <textarea
//                     {...register(`traumaticEventDetails.${i}.description`)}
//                     placeholder="What happened? (Brief description)"
//                     rows={4}
//                     className="w-full p-4 border rounded-lg dark:bg-white dark:text-gray-900 focus:ring-2 focus:ring-[#0B2A52] outline-none"
//                   />

//                   <input
//                     {...register(`traumaticEventDetails.${i}.location`)}
//                     placeholder="Location"
//                     className="w-full p-4 border dark:bg-white dark:text-gray-900 rounded-lg focus:ring-2 focus:ring-[#0B2A52] outline-none"
//                   />

//                   <div className="grid grid-cols-2 gap-4">
//                     {/* ====== MONTH FIELD ====== */}
//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">
//                         Month <span className="text-red-600">*</span>
//                       </label>
//                       <input
//                         type="text"
//                         inputMode="numeric"
//                         placeholder="1–12"
//                         {...register(`traumaticEventDetails.${i}.month`, {
//                           required: "Month is required",
//                           validate: (value) => {
//                             if (!value) return "Month is required";
//                             const num = parseInt(value, 10);
//                             if (isNaN(num)) return "Must be a number";
//                             if (num < 1 || num > 12)
//                               return "Month must be 1–12";
//                             return true;
//                           },
//                         })}
//                         onKeyDown={(e) => {
//                           if ([8, 9, 27, 46, 37, 39].includes(e.keyCode))
//                             return;
//                           if (e.ctrlKey || e.metaKey) return;
//                           if (!/[0-9]/.test(e.key)) {
//                             e.preventDefault();
//                           }
//                         }}
//                         onInput={(e) => {
//                           let value = e.target.value.replace(/[^0-9]/g, "");
//                           if (value.length > 2) value = value.slice(0, 2);
//                           if (value && parseInt(value) > 12) value = "12";
//                           e.target.value = value;
//                         }}
//                         className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-[#0B2A52] outline-none dark:bg-white dark:text-gray-900"
//                       />

//                       {errors.traumaticEventDetails?.[i]?.month && (
//                         <p className="mt-1 text-sm text-red-600">
//                           {errors.traumaticEventDetails[i].month.message}
//                         </p>
//                       )}
//                     </div>

//                     <div>
//                       <label className="block text-sm font-medium text-gray-700 mb-1">
//                         Year <span className="text-red-600">*</span>
//                       </label>
//                       <input
//                         type="text"
//                         inputMode="numeric"
//                         placeholder="e.g. 2020"
//                         {...register(`traumaticEventDetails.${i}.year`, {
//                           required: "Year is required",
//                           validate: (value) => {
//                             if (!value) return "Year is required";
//                             const num = parseInt(value, 10);
//                             if (isNaN(num)) return "Must be a valid year";
//                             if (value.length !== 4)
//                               return "Year must be 4 digits";
//                             if (
//                               num < 1900 ||
//                               num > new Date().getFullYear() + 1
//                             )
//                               return `Year must be between 1900 and ${new Date().getFullYear() + 1}`;
//                             return true;
//                           },
//                         })}
//                         onKeyDown={(e) => {
//                           if ([8, 9, 27, 46, 37, 39].includes(e.keyCode))
//                             return;
//                           if (e.ctrlKey || e.metaKey) return;
//                           if (!/[0-9]/.test(e.key)) e.preventDefault();
//                         }}
//                         onInput={(e) => {
//                           let value = e.target.value.replace(/[^0-9]/g, "");
//                           if (value.length > 4) value = value.slice(0, 4);
//                           e.target.value = value;
//                         }}
//                         className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-[#0B2A52] outline-none dark:bg-white dark:text-gray-900"
//                       />
//                       {/* Year Error Message */}
//                       {errors.traumaticEventDetails?.[i]?.year && (
//                         <p className="mt-1 text-sm text-red-600">
//                           {errors.traumaticEventDetails[i].year.message}
//                         </p>
//                       )}
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>
//         )}

//         <OfficialReportSection
//           register={register}
//           control={control}
//           setValue={setValue}
//           watch={watch}
//         />

//         {/* Child Component - Behavioral Changes */}
//         <PTSDOthers register={register} watch={watch} />

//         <TreatmentInformation
//           register={register}
//           control={control}
//           watch={watch}
//           setValue={setValue}
//         />
//         <PTSDEvidence register={register} watch={watch} setValue={setValue} />

//         <div className="flex justify-center gap-4 md:gap-10 mt-10">
//           <button
//             type="button"
//             className="w-[150px] md:w-[200px] bg-white text-blue-800 py-2 border border-blue-800 rounded-md font-semibold uppercase"
//             onClick={() => window.history.back()}
//           >
//             Back
//           </button>
//           <button
//             type="submit"
//             className="w-[150px] md:w-[200px] bg-[#B31942] text-white py-2 rounded-md font-semibold uppercase"
//           >
//             Continue
//           </button>
//         </div>
//       </div>
//     </form>
//   );
// };

// export default PTSDDetails;

import React from "react";
import { useForm, useFieldArray, useWatch } from "react-hook-form";
import { Plus, Trash2 } from "lucide-react";
import { useNavigate } from "react-router";
import { useEffect, useRef, useState } from "react";
import Lottie from "lottie-react";
import { Play, Pause } from "lucide-react";
import backgroundMusic from "../../../henas_voice/hannah_ptsd_claim_information_sensitive.mp3";
import audioWave from "../../../../public/Voice.json";

import PTSDOthers from "./PTSDOthers";
import OfficialReportSection from "./OfficialReportSection";
import TreatmentInformation from "./TreatmentInformation";
import PTSDEvidence from "./PTSDEvidence";

const PTSDDetails = () => {
  const audioRef = useRef(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [audioError, setAudioError] = useState(null);
  const {
    register,
    control,
    watch,
    setValue,
    handleSubmit,
    formState: { errors },
  } = useForm({
    defaultValues: {
      combat_tramatic_event: false,
      personal_traumatic_event_mst_no: false,
      personal_traumatic_event_mst_yes: false,
      other_traumatic_event: false,

      traumaticEventDetails: [],

      was_an_official_report_field_YES: false,
      was_an_official_report_field_NO: false,
      was_an_official_report_field_RESTRICTED: false,
      was_an_official_report_field_UNRESTRICTED: false,
      was_an_official_report_field_NEITHER: false,
      was_an_official_report_field_POLICE_REPORT: false,
      iii_11_police_report_descrption: "",
      was_an_official_report_field_OTHER: false,
      iii_11_other_description: "",

      // Treatment Information Defaults
      have_you_received_treatment_related_to_the_impact_of_the_traumatic_event_listed_in_item_9a:
        "",
      private_helathcare_provider: false,
      va_vet_center: false,
      community_care: false,
      va_medical_center_and_community_based_outpatient_clinics: false,
      department_of_defense_military_treatment_facility: false,
      treatmentEvents: [],

      // Evidence Sources Defaults
      a_rape_crisis_center_or_center_for_domestic_abuse: false,
      a_counseling_facility_or_health_clinic: false,
      family_members_or_roommates: false,
      a_faculty_member: false,
      civilian_police_reports: false,
      medical_reports_from_civilian_physicians: false,
      a_chaplain_or_clergy: false,
      fellow_service_member: false,
      personal_diaries_or_journals: false,
      none: false,
      other_specify_below: false,
      iii_12_other_description: "",
    },
    mode: "onChange",
  });

  const navigate = useNavigate();
  const { fields, append, remove } = useFieldArray({
    control,
    name: "traumaticEventDetails",
  });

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

  const handleAudioEnded = () => setIsPlaying(false);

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
        .catch(() => setAudioError("Failed to play audio."));
    }
  };

  const watchedEvents = useWatch({
    control,
    name: [
      "combat_tramatic_event",
      "personal_traumatic_event_mst_no",
      "personal_traumatic_event_mst_yes",
      "other_traumatic_event",
    ],
  });

  const hasAnyEventSelected = watchedEvents?.some(Boolean);

  const addEvent = () => {
    if (fields.length < 6) {
      append({ description: "", location: "", month: "", year: "" });
    }
  };

  const onSubmit = (data) => {
    if (audioRef.current) audioRef.current.pause();
    const finalData = {
      savedAt: new Date().toISOString(),

      // === Event Types ===
      combat_tramatic_event: data.combat_tramatic_event || false,
      personal_traumatic_event_mst_no:
        data.personal_traumatic_event_mst_no || false,
      personal_traumatic_event_mst_yes:
        data.personal_traumatic_event_mst_yes || false,
      other_traumatic_event: data.other_traumatic_event || false,

      // === Dynamic Events ===
      // ...(data.traumaticEventDetails || []).reduce((acc, event, i) => {
      //   const n = i + 1;
      //   if (event.description)
      //     acc[`brief_description_of_the_traumatic_events_number_${n}`] =
      //       event.description;
      //   if (event.location)
      //     acc[`location_of_the_traumatic_events_number_${n}`] = event.location;
      //   if (event.date)
      //     acc[`dates_the_traumatic_events_occured_year_number_${n}`] =
      //       event.date;
      //   return acc;
      // }, {}),
      ...(data.treatmentEvents || []).reduce((acc, event, i) => {
        const n = i + 1;
        if (event.facility?.trim()) {
          acc[`13c_name_and_location_of_the_treatment_facility_row${n}`] =
            event.facility.trim();
        }
        if (event.month?.trim()) {
          acc[`date_of_treatment_month${n}`] = event.month.trim();
        }
        if (event.year?.trim()) {
          acc[`date_of_treatment_year${n}`] = event.year.trim();
        }
        if (event.dontHaveDate) {
          acc[`dont_have_date${n}`] = true;
        }
        return acc;
      }, {}),

      // === Official Report ===
      was_an_official_report_field_YES:
        data.was_an_official_report_field_YES || false,
      was_an_official_report_field_NO:
        data.was_an_official_report_field_NO || false,
      was_an_official_report_field_RESTRICTED:
        data.was_an_official_report_field_RESTRICTED || false,
      was_an_official_report_field_UNRESTRICTED:
        data.was_an_official_report_field_UNRESTRICTED || false,
      was_an_official_report_field_NEITHER:
        data.was_an_official_report_field_NEITHER || false,
      was_an_official_report_field_POLICE_REPORT:
        data.was_an_official_report_field_POLICE_REPORT || false,
      iii_11_police_report_descrption:
        data.iii_11_police_report_descrption || "",
      was_an_official_report_field_OTHER:
        data.was_an_official_report_field_OTHER || false,
      iii_11_other_description: data.iii_11_other_description || "",

      increased_decreased_visits_to_a_healthcare_professional_counselor_or_treatment_facility_checkbox:
        data.increased_decreased_visits_to_a_healthcare_professional_counselor_or_treatment_facility_checkbox ||
        false,
      request_for_a_change_in_occupational_series_or_duty_assignment_checkbox:
        data.request_for_a_change_in_occupational_series_or_duty_assignment_checkbox ||
        false,
      behavioral_changes_experienced_following_the_traumatic_event_1:
        data.behavioral_changes_experienced_following_the_traumatic_event_1 ||
        false,
      behavioral_changes_experienced_following_the_traumatic_event_2:
        data.behavioral_changes_experienced_following_the_traumatic_event_2 ||
        false,
      behavioral_changes_experienced_following_the_traumatic_event_3:
        data.behavioral_changes_experienced_following_the_traumatic_event_3 ||
        false,
      behavioral_changes_experienced_following_the_traumatic_event_4:
        data.behavioral_changes_experienced_following_the_traumatic_event_4 ||
        false,
      behavioral_changes_experienced_following_the_traumatic_event_5:
        data.behavioral_changes_experienced_following_the_traumatic_event_5 ||
        false,
      behavioral_changes_experienced_following_the_traumatic_event_6:
        data.behavioral_changes_experienced_following_the_traumatic_event_6 ||
        false,
      behavioral_changes_experienced_following_the_traumatic_event_7:
        data.behavioral_changes_experienced_following_the_traumatic_event_7 ||
        false,
      behavioral_changes_experienced_following_the_traumatic_event_8:
        data.behavioral_changes_experienced_following_the_traumatic_event_8 ||
        false,
      pregnancy_tests_around_the_time_of_the_traumatic_event:
        data.pregnancy_tests_around_the_time_of_the_traumatic_event || false,
      tests_for_sexually_transmitted_infections:
        data.tests_for_sexually_transmitted_infections || false,
      economic_or_social_behavioral_changes:
        data.economic_or_social_behavioral_changes || false,
      changes_in_or_breakup_of_a_significant_relationship:
        data.changes_in_or_breakup_of_a_significant_relationship || false,

      // Input Values
      increased_decreased_visits_to_a_healthcare_professional_counselor_or_treatment_facility:
        data.increased_decreased_visits_to_a_healthcare_professional_counselor_or_treatment_facility ||
        "",
      request_for_a_change_in_occupational_series_or_duty_assignment:
        data.request_for_a_change_in_occupational_series_or_duty_assignment ||
        "",
      increased_decreased_use_of_leave:
        data.increased_decreased_use_of_leave || "",
      changes_in_performance_or_performance_evaluations:
        data.changes_in_performance_or_performance_evaluations || "",
      episodes_of_depression_panic_attacks_or_anxiety:
        data.episodes_of_depression_panic_attacks_or_anxiety || "",
      increaseddecreased_use_of_prescription_medications:
        data.increaseddecreased_use_of_prescription_medications || "",
      increaseddecreased_use_of_overthe_counter_medications:
        data.increaseddecreased_use_of_overthe_counter_medications || "",
      increaseddecreased_use_of_alcohol_or_drugs:
        data.increaseddecreased_use_of_alcohol_or_drugs || "",
      disciplinary_or_legal_difficulties:
        data.disciplinary_or_legal_difficulties || "",
      changes_in_eating_habits_such_as_overeating_or_undereating_or_significant_changes_in_weight:
        data.changes_in_eating_habits_such_as_overeating_or_undereating_or_significant_changes_in_weight ||
        "",
      pregnancy_tests_around_the_time_of_the_traumatic_events:
        data.pregnancy_tests_around_the_time_of_the_traumatic_events || "",
      testss_for_sexually_transmitted_infections:
        data.testss_for_sexually_transmitted_infections || "",
      economics_or_social_behavioral_changes:
        data.economics_or_social_behavioral_changes || "",
      changes_in_or_breakup_of_a_significant_relationships:
        data.changes_in_or_breakup_of_a_significant_relationships || "",

      // === Treatment ===
      have_you_received_treatment_related_to_the_impact_of_the_traumatic_event_listed_in_item_9a_1:
        data.have_you_received_treatment_related_to_the_impact_of_the_traumatic_event_listed_in_item_9a ===
        "yes",
      have_you_received_treatment_related_to_the_impact_of_the_traumatic_event_listed_in_item_9a_2:
        data.have_you_received_treatment_related_to_the_impact_of_the_traumatic_event_listed_in_item_9a ===
        "no",
      private_helathcare_provider: data.private_helathcare_provider || false,
      va_vet_center: data.va_vet_center || false,
      community_care: data.community_care || false,
      va_medical_center_and_community_based_outpatient_clinics:
        data.va_medical_center_and_community_based_outpatient_clinics || false,
      department_of_defense_military_treatment_facility:
        data.department_of_defense_military_treatment_facility || false,

      ...(data.traumaticEventDetails || []).reduce((acc, event, i) => {
        const n = i + 1;

        if (event.description?.trim()) {
          acc[`brief_description_of_the_traumatic_events_number_${n}`] =
            event.description.trim();
        }
        if (event.location?.trim()) {
          acc[`location_of_the_traumatic_events_number_${n}`] =
            event.location.trim();
        }
        if (event.month?.trim()) {
          acc[`dates_the_traumatic_events_occured_month_number_${n}`] =
            event.month.trim();
        }
        if (
          event.year !== undefined &&
          event.year !== null &&
          event.year !== ""
        ) {
          acc[`dates_the_traumatic_events_occured_year_number_${n}`] =
            event.year;
        }

        return acc;
      }, {}),

      a_rape_crisis_center_or_center_for_domestic_abuse:
        data.a_rape_crisis_center_or_center_for_domestic_abuse || false,
      a_counseling_facility_or_health_clinic:
        data.a_counseling_facility_or_health_clinic || false,
      family_members_or_roommates: data.family_members_or_roommates || false,
      a_faculty_member: data.a_faculty_member || false,
      civilian_police_reports: data.civilian_police_reports || false,
      medical_reports_from_civilian_physicians:
        data.medical_reports_from_civilian_physicians || false,
      a_chaplain_or_clergy: data.a_chaplain_or_clergy || false,
      fellow_service_member: data.fellow_service_member || false,
      personal_diaries_or_journals: data.personal_diaries_or_journals || false,
      none: data.none || false,
      other_specify_below: data.other_specify_below || false,
      iii_12_other_description: data.iii_12_other_description || "",
    };

    localStorage.setItem("ptsdDetailsInfo", JSON.stringify(finalData));
    navigate("/gulf_war_location");
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="min-h-screen bg-gray-50 md:pt-40 py-10 px-4"
    >
      <audio ref={audioRef} src={backgroundMusic} onEnded={handleAudioEnded} />

      <div className="max-w-4xl mx-auto space-y-12">
        <div className="text-start">
          <h1 className="text-4xl font-bold text-[#0B2A52]">
            PTSD Claim Information
          </h1>
          <p className="text-gray-600 mt-2">
            All data saved only when you click Continue
          </p>

          <div className="flex justify-end -mb-8">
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
        </div>

        {/* Traumatic Event Types */}
        <div className="bg-white rounded-2xl shadow-lg border p-8">
          <h2 className="text-2xl font-bold text-[#0B2A52]">
            Type of Traumatic Event(s)
          </h2>
          <p className="text-base py-5 dark:text-gray-900 text-gray-900">
            SELECT THE TYPE OF IN-SERVICE TRAUMATIC EVENT(S) YOU EXPERIENCED{" "}
            <br />
            (Check more than one, if applicable)
          </p>
          <div className="space-y-4">
            {[
              {
                name: "combat_tramatic_event",
                label: "Combat Traumatic Event(s)",
              },
              {
                name: "personal_traumatic_event_mst_no",
                label: "Personal Trauma (Non-MST)",
              },
              {
                name: "personal_traumatic_event_mst_yes",
                label: "Military Sexual Trauma (MST)",
              },
              {
                name: "other_traumatic_event",
                label: "Other Traumatic Event(s)",
              },
            ].map((item) => (
              <label
                key={item.name}
                className="flex items-center p-4 bg-gray-50 rounded-lg hover:bg-gray-100 cursor-pointer transition"
              >
                <input
                  type="checkbox"
                  {...register(item.name)}
                  className="w-6 h-6 text-[#0B2A52] rounded focus:ring-[#0B2A52]"
                />
                <span className="ml-4 font-medium text-gray-800">
                  {item.label}
                </span>
              </label>
            ))}
          </div>
        </div>

        {/* Dynamic Event Details */}
        {hasAnyEventSelected && (
          <div className="space-y-6">
            <div className="flex justify-between items-center">
              <h2 className="text-2xl font-bold text-[#0B2A52]">
                Event Details (Up to 6)
              </h2>
              {fields.length < 6 && (
                <button
                  type="button"
                  onClick={addEvent}
                  className="flex items-center gap-2 px-6 py-3 bg-[#0B2A52] text-white rounded-lg hover:bg-[#091f3d] transition font-medium"
                >
                  <Plus size={20} /> Add Event ({fields.length}/6)
                </button>
              )}
            </div>

            {fields.map((field, i) => (
              <div
                key={field.id}
                className="bg-white rounded-2xl shadow-md border p-6"
              >
                <div className="flex justify-between items-center mb-4">
                  <h3 className="text-xl font-bold text-[#0B2A52]">
                    Traumatic Event #{i + 1}
                  </h3>
                  <button
                    type="button"
                    onClick={() => remove(i)}
                    className="text-red-600 hover:text-red-800"
                  >
                    <Trash2 size={22} />
                  </button>
                </div>
                <div className="space-y-4">
                  <textarea
                    {...register(`traumaticEventDetails.${i}.description`)}
                    placeholder="What happened? (Brief description)"
                    rows={4}
                    className="w-full p-4 border rounded-lg dark:bg-white dark:text-gray-900 focus:ring-2 focus:ring-[#0B2A52] outline-none"
                  />

                  <input
                    {...register(`traumaticEventDetails.${i}.location`)}
                    placeholder="Location"
                    className="w-full p-4 border dark:bg-white dark:text-gray-900 rounded-lg focus:ring-2 focus:ring-[#0B2A52] outline-none"
                  />

                  <div className="grid grid-cols-2 gap-4">
                    {/* ====== MONTH FIELD ====== */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Month <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="1–12"
                        {...register(`traumaticEventDetails.${i}.month`, {
                          required: "Month is required",
                          validate: (value) => {
                            if (!value) return "Month is required";
                            const num = parseInt(value, 10);
                            if (isNaN(num)) return "Must be a number";
                            if (num < 1 || num > 12)
                              return "Month must be 1–12";
                            return true;
                          },
                        })}
                        onKeyDown={(e) => {
                          if ([8, 9, 27, 46, 37, 39].includes(e.keyCode))
                            return;
                          if (e.ctrlKey || e.metaKey) return;
                          if (!/[0-9]/.test(e.key)) {
                            e.preventDefault();
                          }
                        }}
                        onInput={(e) => {
                          let value = e.target.value.replace(/[^0-9]/g, "");
                          if (value.length > 2) value = value.slice(0, 2);
                          if (value && parseInt(value) > 12) value = "12";
                          e.target.value = value;
                        }}
                        className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-[#0B2A52] outline-none dark:bg-white dark:text-gray-900"
                      />

                      {errors.traumaticEventDetails?.[i]?.month && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.traumaticEventDetails[i].month.message}
                        </p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Year <span className="text-red-600">*</span>
                      </label>
                      <input
                        type="text"
                        inputMode="numeric"
                        placeholder="e.g. 2020"
                        {...register(`traumaticEventDetails.${i}.year`, {
                          required: "Year is required",
                          validate: (value) => {
                            if (!value) return "Year is required";
                            const num = parseInt(value, 10);
                            if (isNaN(num)) return "Must be a valid year";
                            if (value.length !== 4)
                              return "Year must be 4 digits";
                            if (
                              num < 1900 ||
                              num > new Date().getFullYear() + 1
                            )
                              return `Year must be between 1900 and ${new Date().getFullYear() + 1}`;
                            return true;
                          },
                        })}
                        onKeyDown={(e) => {
                          if ([8, 9, 27, 46, 37, 39].includes(e.keyCode))
                            return;
                          if (e.ctrlKey || e.metaKey) return;
                          if (!/[0-9]/.test(e.key)) e.preventDefault();
                        }}
                        onInput={(e) => {
                          let value = e.target.value.replace(/[^0-9]/g, "");
                          if (value.length > 4) value = value.slice(0, 4);
                          e.target.value = value;
                        }}
                        className="w-full p-4 border rounded-lg focus:ring-2 focus:ring-[#0B2A52] outline-none dark:bg-white dark:text-gray-900"
                      />
                      {/* Year Error Message */}
                      {errors.traumaticEventDetails?.[i]?.year && (
                        <p className="mt-1 text-sm text-red-600">
                          {errors.traumaticEventDetails[i].year.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        <OfficialReportSection
          register={register}
          control={control}
          setValue={setValue}
          watch={watch}
        />

        {/* Child Component - Behavioral Changes */}
        <PTSDOthers register={register} watch={watch} />

        <TreatmentInformation
          register={register}
          control={control}
          watch={watch}
          setValue={setValue}
        />
        <PTSDEvidence register={register} watch={watch} setValue={setValue} />

        <div className="flex justify-center gap-4 md:gap-10 mt-10">
          <button
            type="button"
            className="w-[150px] md:w-[200px] bg-white text-blue-800 py-2 border border-blue-800 rounded-md font-semibold uppercase"
            onClick={() => window.history.back()}
          >
            Back
          </button>
          <button
            type="submit"
            className="w-[150px] md:w-[200px] bg-[#B31942] text-white py-2 rounded-md font-semibold uppercase"
          >
            Continue
          </button>
        </div>
      </div>
    </form>
  );
};

export default PTSDDetails;
