// import React from "react";
// import { useForm } from "react-hook-form";
// import { Link, useNavigate } from "react-router-dom";

// function ToxinExposureForm() {
//   const navigate = useNavigate();

//   const {
//     register,
//     handleSubmit,
//     watch,
//     formState: { errors },
//   } = useForm({
//     defaultValues: {
//       did_you_serve_gulf_war_hazard_location_yes: "",
//       location_from_month: "",
//       location_from_year: "",
//       location_to_month: "",
//       location_to_year: "",

//       herbicide_yes: "",
//       location_from_month2: "",
//       location_from_year2: "",
//       location_to_month2: "",
//       location_to_year2: "",
//       please_list_other_locations_where_you_served_if_not_listed_above: "",
//     },
//   });

//   const gulfWarYes = watch("did_you_serve_gulf_war_hazard_location_yes");
//   const herbicideYes = watch("herbicide_yes");

//   const onSubmit = (data) => {
//     const result = {
//       // Gulf War Section
//       did_you_serve_gulf_war_hazard_location_yes:
//         data.did_you_serve_gulf_war_hazard_location_yes === "true",
//       did_you_serve_gulf_war_hazard_location_no:
//         data.did_you_serve_gulf_war_hazard_location_yes === "false",

//       location_from_month:
//         gulfWarYes === "true" ? data.location_from_month : null,
//       location_from_year:
//         gulfWarYes === "true" ? data.location_from_year : null,
//       location_to_month: gulfWarYes === "true" ? data.location_to_month : null,
//       location_to_year: gulfWarYes === "true" ? data.location_to_year : null,

//       // Herbicide Section
//       herbicide_yes: data.herbicide_yes === "true",
//       herbicide_no: data.herbicide_yes === "false",

//       location_from_month2: data.location_from_month2 || null,
//       location_from_year2: data.location_from_year2 || null,
//       location_to_month2: data.location_to_month2 || null,
//       location_to_year2: data.location_to_year2 || null,

//       please_list_other_locations_where_you_served_if_not_listed_above:
//         data.herbicide_yes === "false"
//           ? data.please_list_other_locations_where_you_served_if_not_listed_above
//           : null,
//     };

//     localStorage.setItem("toxinExposure", JSON.stringify(result));
//     navigate("/toxin_exposure", { state: result });
//   };

//   return (
//     <div className="min-h-screen bg-white flex justify-center items-center md:p-4 p-2 pt-14 md:pt-40">
//       <div className="w-full max-w-4xl md:bg-white md:shadow-md rounded-lg md:p-6">
//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
//           {/* === Gulf War Section === */}
//           <div>
//             <h2 className="text-2xl font-bold text-blue-800 mb-6">
//               Did you serve in GULF WAR HAZARD LOCATIONS?
//             </h2>

//             <div className="flex gap-16">
//               <label className="flex items-center space-x-3">
//                 <input
//                   type="radio"
//                   value="true"
//                   {...register("did_you_serve_gulf_war_hazard_location_yes", {
//                     required: "Required",
//                   })}
//                   className="h-4 w-4 text-blue-600"
//                 />
//                 <span className="text-xl font-medium text-blue-800">Yes</span>
//               </label>
//               <label className="flex items-center space-x-3">
//                 <input
//                   type="radio"
//                   value="false"
//                   {...register("did_you_serve_gulf_war_hazard_location_yes", {
//                     required: "Required",
//                   })}
//                   className="h-4 w-4 text-blue-600"
//                 />
//                 <span className="text-xl font-medium text-blue-800">No</span>
//               </label>
//             </div>
//             {errors.did_you_serve_gulf_war_hazard_location_yes && (
//               <p className="text-red-600 mt-2">This field is required</p>
//             )}

//             {gulfWarYes === "true" && (
//               <div className="mt-8">
//                 <p className="font-semibold text-blue-800 mb-4">
//                   When did you serve there?
//                 </p>
//                 <div className="grid md:grid-cols-2 gap-8">
//                   <div>
//                     <span className="font-medium text-blue-800">From:</span>
//                     <div className="flex gap-3 mt-2">
//                       <input
//                         type="text"
//                         placeholder="MM"
//                         maxLength="2"
//                         {...register("location_from_month", {
//                           required: "MM required",
//                         })}
//                         className="w-32 px-4 py-2 dark:bg-white dark:text-gray-900  border rounded-md"
//                       />
//                       <input
//                         type="text"
//                         placeholder="YYYY"
//                         maxLength="4"
//                         {...register("location_from_year", {
//                           required: "YYYY required",
//                         })}
//                         className="w-32 px-4 py-2 border dark:bg-white dark:text-gray-900  rounded-md"
//                       />
//                     </div>
//                   </div>
//                   <div>
//                     <span className="font-medium text-blue-800">To:</span>
//                     <div className="flex gap-3 mt-2">
//                       <input
//                         type="text"
//                         placeholder="MM"
//                         maxLength="2"
//                         {...register("location_to_month", {
//                           required: "MM required",
//                         })}
//                         className="w-32 px-4 py-2 dark:bg-white dark:text-gray-900  border rounded-md"
//                       />
//                       <input
//                         type="text"
//                         placeholder="YYYY"
//                         maxLength="4"
//                         {...register("location_to_year", {
//                           required: "YYYY required",
//                         })}
//                         className="w-32 px-4 py-2 dark:bg-white dark:text-gray-900 border rounded-md"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* === Herbicide Section === */}
//           <div className="pb-12">
//             <h2 className="text-2xl font-bold text-blue-800 mb-6">
//               DID YOU SERVE IN ANY OF THE FOLLOWING HERBICIDE (e.g., Agent
//               Orange) LOCATIONS?
//             </h2>

//             <p className="text-gray-700 mb-6 leading-relaxed">
//               Republic of Vietnam (incl. territorial waters), Thailand
//               U.S./Royal Thai bases, Laos, Cambodia (Mimot/Krek, Kampong Cham),
//               Guam/American Samoa, Johnston Atoll, Korean DMZ, or C-123 aircraft
//               with herbicide exposure
//             </p>

//             <div className="flex gap-16 mb-8">
//               <label className="flex items-center space-x-3">
//                 <input
//                   type="radio"
//                   value="true"
//                   {...register("herbicide_yes", {
//                     required: "Please select Yes or No",
//                   })}
//                   className="h-4 w-4 text-blue-600"
//                 />
//                 <span className="text-xl font-medium text-blue-800">Yes</span>
//               </label>
//               <label className="flex items-center space-x-3">
//                 <input
//                   type="radio"
//                   value="false"
//                   {...register("herbicide_yes", {
//                     required: "Please select Yes or No",
//                   })}
//                   className="h-4 w-4 text-blue-600"
//                 />
//                 <span className="text-xl font-medium text-blue-800">No</span>
//               </label>
//             </div>
//             {errors.herbicide_yes && (
//               <p className="text-red-600">{errors.herbicide_yes.message}</p>
//             )}

//             {/* Other locations - only if No */}
//             {herbicideYes === "false" && (
//               <div className="mb-8">
//                 <label className="block text-lg font-medium text-blue-800 mb-3">
//                   Please list other location(s) where you served, if not listed
//                   above:
//                 </label>
//                 <textarea
//                   {...register(
//                     "please_list_other_locations_where_you_served_if_not_listed_above",
//                     {
//                       required:
//                         herbicideYes === "false"
//                           ? "This field is required"
//                           : false,
//                     }
//                   )}
//                   rows="4"
//                   className="w-full px-4 py-3 border dark:bg-white dark:text-gray-900 border-gray-400 rounded-md"
//                   placeholder="Type locations here..."
//                 />
//                 {errors.please_list_other_locations_where_you_served_if_not_listed_above && (
//                   <p className="text-red-600 text-sm mt-1">
//                     {
//                       errors
//                         .please_list_other_locations_where_you_served_if_not_listed_above
//                         .message
//                     }
//                   </p>
//                 )}
//               </div>
//             )}

//             {/* Date fields - show always after selecting yes/no */}
//             {(herbicideYes === "true" || herbicideYes === "false") && (
//               <div className="mt-8">
//                 <p className="text-xl font-semibold text-blue-800 mb-6">
//                   WHEN DID YOU SERVE IN THESE LOCATIONS? (MM-YYYY)
//                 </p>
//                 <div className="grid md:grid-cols-2 gap-10">
//                   <div>
//                     <label className="block font-medium text-blue-800 mb-2">
//                       From:
//                     </label>
//                     <div className="flex gap-4">
//                       <input
//                         type="text"
//                         placeholder="MM"
//                         maxLength="2"
//                         {...register("location_from_month2", {
//                           required: "Month required",
//                           pattern: {
//                             value: /^(0?[1-9]|1[0-2])$/,
//                             message: "01–12",
//                           },
//                         })}
//                         className="w-32 px-4 py-2 border dark:bg-white dark:text-gray-900 rounded-md"
//                       />
//                       <input
//                         type="text"
//                         placeholder="YYYY"
//                         maxLength="4"
//                         {...register("location_from_year2", {
//                           required: "Year required",
//                           pattern: {
//                             value: /^\d{4}$/,
//                             message: "4-digit year",
//                           },
//                         })}
//                         className="w-32 px-4 py-2 dark:bg-white dark:text-gray-900 border rounded-md"
//                       />
//                     </div>
//                   </div>
//                   <div>
//                     <label className="block font-medium text-blue-800 mb-2">
//                       To:
//                     </label>
//                     <div className="flex gap-4">
//                       <input
//                         type="text"
//                         placeholder="MM"
//                         maxLength="2"
//                         {...register("location_to_month2", {
//                           required: "Month required",
//                           pattern: {
//                             value: /^(0?[1-9]|1[0-2])$/,
//                             message: "01–12",
//                           },
//                         })}
//                         className="w-32 px-4 py-2 border dark:bg-white dark:text-gray-900 rounded-md"
//                       />
//                       <input
//                         type="text"
//                         placeholder="YYYY"
//                         maxLength="4"
//                         {...register("location_to_year2", {
//                           required: "Year required",
//                           pattern: {
//                             value: /^\d{4}$/,
//                             message: "4-digit year",
//                           },
//                         })}
//                         className="w-32 px-4 py-2 border dark:bg-white dark:text-gray-900 rounded-md"
//                       />
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>

//           {/* Buttons */}

//           <div className="flex justify-center gap-4 md:gap-10 mt-10 pt-10 md:mt-6 md:pt-10 md:pb-10">
//             {/* Back Button */}
//             <button
//               type="button"
//               className="w-[150px] md:w-[200px] bg-white text-blue-800 py-2 border uppercase border-blue-800 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 font-semibold"
//               onClick={() => window.history.back()}
//             >
//               Back
//             </button>

//             {/* Continue Button */}
//             <Link
//               onClick={handleSubmit(onSubmit)}
//               className="w-[150px] md:w-[200px] bg-[#B31942] text-white py-2 rounded-md hover:bg-[#aa2b4d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 font-semibold text-center flex items-center justify-center"
//             >
//               Continue
//             </Link>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// }

// export default ToxinExposureForm;

import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";

function ToxinExposureForm() {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      did_you_serve_gulf_war_hazard_location_yes: false,
      did_you_serve_gulf_war_hazard_location_no: false,

      herbicide_yes: false,
      herbicide_no: false,

      location_from_month: "",
      location_from_year: "",
      location_to_month: "",
      location_to_year: "",

      location_from_month2: "",
      location_from_year2: "",
      location_to_month2: "",
      location_to_year2: "",
      please_list_other_locations_where_you_served_if_not_listed_above: "",
    },
  });

  const gulfWarYes = watch("did_you_serve_gulf_war_hazard_location_yes");
  const gulfWarNo = watch("did_you_serve_gulf_war_hazard_location_no");
  const herbicideYes = watch("herbicide_yes");
  const herbicideNo = watch("herbicide_no");

  const handleGulfWarCheckbox = (type) => {
    if (type === "yes") {
      setValue("did_you_serve_gulf_war_hazard_location_yes", !gulfWarYes);
      setValue("did_you_serve_gulf_war_hazard_location_no", false);
    } else {
      setValue("did_you_serve_gulf_war_hazard_location_no", !gulfWarNo);
      setValue("did_you_serve_gulf_war_hazard_location_yes", false);
    }
  };

  const handleHerbicideCheckbox = (type) => {
    if (type === "yes") {
      setValue("herbicide_yes", !herbicideYes);
      setValue("herbicide_no", false);
    } else {
      setValue("herbicide_no", !herbicideNo);
      setValue("herbicide_yes", false);
    }
  };

  const onSubmit = (data) => {
    const result = {
      did_you_serve_gulf_war_hazard_location_yes:
        data.did_you_serve_gulf_war_hazard_location_yes,
      did_you_serve_gulf_war_hazard_location_no:
        data.did_you_serve_gulf_war_hazard_location_no,

      location_from_month: data.did_you_serve_gulf_war_hazard_location_yes
        ? data.location_from_month
        : null,
      location_from_year: data.did_you_serve_gulf_war_hazard_location_yes
        ? data.location_from_year
        : null,
      location_to_month: data.did_you_serve_gulf_war_hazard_location_yes
        ? data.location_to_month
        : null,
      location_to_year: data.did_you_serve_gulf_war_hazard_location_yes
        ? data.location_to_year
        : null,

      herbicide_yes: data.herbicide_yes,
      herbicide_no: data.herbicide_no,

      location_from_month2: data.herbicide_yes
        ? data.location_from_month2
        : null,
      location_from_year2: data.herbicide_yes ? data.location_from_year2 : null,
      location_to_month2: data.herbicide_yes ? data.location_to_month2 : null,
      location_to_year2: data.herbicide_yes ? data.location_to_year2 : null,

      please_list_other_locations_where_you_served_if_not_listed_above:
        data.herbicide_yes
          ? data.please_list_other_locations_where_you_served_if_not_listed_above
          : null,
    };

    localStorage.setItem("toxinExposure", JSON.stringify(result));
    navigate("/toxin_exposure", { state: result });
  };

  const validateCheckboxSelection = () => {
    return gulfWarYes || gulfWarNo;
  };

  const validateHerbicideSelection = () => {
    return herbicideYes || herbicideNo;
  };

  return (
    <div className="min-h-screen bg-white flex justify-center items-center md:p-4 p-2 pt-14 md:pt-40">
      <div className="w-full max-w-4xl md:bg-white md:shadow-md rounded-lg md:p-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
          <div>
            <h2 className="text-2xl font-bold text-blue-800 mb-6">
              Did you serve in GULF WAR HAZARD LOCATIONS?
            </h2>

            <div className="flex gap-16">
              {/* Yes Checkbox */}
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={gulfWarYes}
                  onChange={() => handleGulfWarCheckbox("yes")}
                  className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="text-xl font-medium text-blue-800">Yes</span>
              </label>

              {/* No Checkbox */}
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={gulfWarNo}
                  onChange={() => handleGulfWarCheckbox("no")}
                  className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="text-xl font-medium text-blue-800">No</span>
              </label>
            </div>

            {gulfWarYes && (
              <div className="mt-8">
                <p className="font-semibold text-blue-800 mb-4">
                  When did you serve there?
                </p>
                <div className="grid md:grid-cols-2 gap-8">
                  <div>
                    <span className="font-medium text-blue-800">From:</span>
                    <div className="flex gap-3 mt-2">
                      <input
                        type="text"
                        placeholder="MM"
                        maxLength="2"
                        {...register("location_from_month", {
                          required: gulfWarYes ? "MM required" : false,
                        })}
                        className="w-32 px-4 py-2 dark:bg-white dark:text-gray-900  border rounded-md"
                      />
                      <input
                        type="text"
                        placeholder="YYYY"
                        maxLength="4"
                        {...register("location_from_year", {
                          required: gulfWarYes ? "YYYY required" : false,
                        })}
                        className="w-32 px-4 py-2 border dark:bg-white dark:text-gray-900  rounded-md"
                      />
                    </div>
                    {gulfWarYes && errors.location_from_month && (
                      <p className="text-red-600 text-sm mt-1">
                        {errors.location_from_month.message}
                      </p>
                    )}
                    {gulfWarYes && errors.location_from_year && (
                      <p className="text-red-600 text-sm mt-1">
                        {errors.location_from_year.message}
                      </p>
                    )}
                  </div>
                  <div>
                    <span className="font-medium text-blue-800">To:</span>
                    <div className="flex gap-3 mt-2">
                      <input
                        type="text"
                        placeholder="MM"
                        maxLength="2"
                        {...register("location_to_month", {
                          required: gulfWarYes ? "MM required" : false,
                        })}
                        className="w-32 px-4 py-2 dark:bg-white dark:text-gray-900  border rounded-md"
                      />
                      <input
                        type="text"
                        placeholder="YYYY"
                        maxLength="4"
                        {...register("location_to_year", {
                          required: gulfWarYes ? "YYYY required" : false,
                        })}
                        className="w-32 px-4 py-2 dark:bg-white dark:text-gray-900 border rounded-md"
                      />
                    </div>
                    {gulfWarYes && errors.location_to_month && (
                      <p className="text-red-600 text-sm mt-1">
                        {errors.location_to_month.message}
                      </p>
                    )}
                    {gulfWarYes && errors.location_to_year && (
                      <p className="text-red-600 text-sm mt-1">
                        {errors.location_to_year.message}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* === Herbicide Section === */}
          <div className="pb-12">
            <h2 className="text-2xl font-bold text-blue-800 mb-6">
              DID YOU SERVE IN ANY OF THE FOLLOWING HERBICIDE (e.g., Agent
              Orange) LOCATIONS?
            </h2>

            <p className="text-gray-700 mb-6 leading-relaxed">
              Republic of Vietnam (incl. territorial waters), Thailand
              U.S./Royal Thai bases, Laos, Cambodia (Mimot/Krek, Kampong Cham),
              Guam/American Samoa, Johnston Atoll, Korean DMZ, or C-123 aircraft
              with herbicide exposure
            </p>

            <div className="flex gap-16 mb-8">
              {/* Yes Checkbox */}
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={herbicideYes}
                  onChange={() => handleHerbicideCheckbox("yes")}
                  className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="text-xl font-medium text-blue-800">Yes</span>
              </label>

              {/* No Checkbox */}
              <label className="flex items-center space-x-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={herbicideNo}
                  onChange={() => handleHerbicideCheckbox("no")}
                  className="h-4 w-4 text-blue-600 rounded border-gray-300 focus:ring-blue-500"
                />
                <span className="text-xl font-medium text-blue-800">No</span>
              </label>
            </div>

            {/* Date fields - show only if Yes */}
            {herbicideYes && (
              <>
                {/* Other locations - only if Yes */}
                <div className="mb-8">
                  <label className="block text-lg font-medium text-blue-800 mb-3">
                    Please list other location(s) where you served, if not
                    listed above:
                  </label>
                  <textarea
                    {...register(
                      "please_list_other_locations_where_you_served_if_not_listed_above",
                      {
                        required: herbicideYes
                          ? "This field is required"
                          : false,
                      }
                    )}
                    rows="4"
                    className="w-full px-4 py-3 border dark:bg-white dark:text-gray-900 border-gray-400 rounded-md"
                    placeholder="Type locations here..."
                  />
                  {errors.please_list_other_locations_where_you_served_if_not_listed_above && (
                    <p className="text-red-600 text-sm mt-1">
                      {
                        errors
                          .please_list_other_locations_where_you_served_if_not_listed_above
                          .message
                      }
                    </p>
                  )}
                </div>

                {/* Date fields */}
                <div className="mt-8">
                  <p className="text-xl font-semibold text-blue-800 mb-6">
                    WHEN DID YOU SERVE IN THESE LOCATIONS? (MM-YYYY)
                  </p>
                  <div className="grid md:grid-cols-2 gap-10">
                    <div>
                      <label className="block font-medium text-blue-800 mb-2">
                        From:
                      </label>
                      <div className="flex gap-4">
                        <input
                          type="text"
                          placeholder="MM"
                          maxLength="2"
                          {...register("location_from_month2", {
                            required: herbicideYes ? "Month required" : false,
                            pattern: {
                              value: /^(0?[1-9]|1[0-2])$/,
                              message: "01–12",
                            },
                          })}
                          className="w-32 px-4 py-2 border dark:bg-white dark:text-gray-900 rounded-md"
                        />
                        <input
                          type="text"
                          placeholder="YYYY"
                          maxLength="4"
                          {...register("location_from_year2", {
                            required: herbicideYes ? "Year required" : false,
                            pattern: {
                              value: /^\d{4}$/,
                              message: "4-digit year",
                            },
                          })}
                          className="w-32 px-4 py-2 dark:bg-white dark:text-gray-900 border rounded-md"
                        />
                      </div>
                      {herbicideYes && errors.location_from_month2 && (
                        <p className="text-red-600 text-sm mt-1">
                          {errors.location_from_month2.message}
                        </p>
                      )}
                      {herbicideYes && errors.location_from_year2 && (
                        <p className="text-red-600 text-sm mt-1">
                          {errors.location_from_year2.message}
                        </p>
                      )}
                    </div>
                    <div>
                      <label className="block font-medium text-blue-800 mb-2">
                        To:
                      </label>
                      <div className="flex gap-4">
                        <input
                          type="text"
                          placeholder="MM"
                          maxLength="2"
                          {...register("location_to_month2", {
                            required: herbicideYes ? "Month required" : false,
                            pattern: {
                              value: /^(0?[1-9]|1[0-2])$/,
                              message: "01–12",
                            },
                          })}
                          className="w-32 px-4 py-2 border dark:bg-white dark:text-gray-900 rounded-md"
                        />
                        <input
                          type="text"
                          placeholder="YYYY"
                          maxLength="4"
                          {...register("location_to_year2", {
                            required: herbicideYes ? "Year required" : false,
                            pattern: {
                              value: /^\d{4}$/,
                              message: "4-digit year",
                            },
                          })}
                          className="w-32 px-4 py-2 border dark:bg-white dark:text-gray-900 rounded-md"
                        />
                      </div>
                      {herbicideYes && errors.location_to_month2 && (
                        <p className="text-red-600 text-sm mt-1">
                          {errors.location_to_month2.message}
                        </p>
                      )}
                      {herbicideYes && errors.location_to_year2 && (
                        <p className="text-red-600 text-sm mt-1">
                          {errors.location_to_year2.message}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Buttons */}

          <div className="flex justify-center gap-4 md:gap-10 mt-10 pt-10 md:mt-6 md:pt-10 md:pb-10">
            {/* Back Button */}
            <button
              type="button"
              className="w-[150px] md:w-[200px] bg-white text-blue-800 py-2 border uppercase border-blue-800 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 font-semibold"
              onClick={() => window.history.back()}
            >
              Back
            </button>

            {/* Continue Button */}
            <Link
              onClick={handleSubmit(onSubmit)}
              className="w-[150px] md:w-[200px] bg-[#B31942] text-white py-2 rounded-md hover:bg-[#aa2b4d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 font-semibold text-center flex items-center justify-center"
            >
              Continue
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ToxinExposureForm;
