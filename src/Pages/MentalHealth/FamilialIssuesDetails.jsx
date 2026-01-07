// import React from "react";
// import mentalLogo from "../../assets/mental_health_logo.png";
// import { Link, useNavigate } from "react-router-dom";
// import { useForm } from "react-hook-form";

// const FamilialIssuesDetails = () => {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     watch,
//   } = useForm();
//   const navigate = useNavigate();

//   const facingFamilialIssues = watch("familialIssues");
//   const onSubmit = (data) => {
//     console.log("familiar_issues", data);
//     localStorage.setItem("familiar_issues", JSON.stringify(data));

//     navigate("/comfirm_mental_health");
//   };

//   return (
//     <div className="flex justify-center items-center min-h-[85vh]  md:min-h-screen bg-gray-100 pt-14 pb-10 md:pt-32">
//       <div className="md:p-6 p-2 rounded-lg  w-full max-w-4xl  flex flex-col justify-between">
//         <div className="bg-[#002B5C] w-full rounded-lg p-6 mb-6 flex flex-col items-center mt-20 md:pt-0">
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

//         {/* Form Section */}
//         <form
//           onSubmit={handleSubmit(onSubmit)}
//           className="space-y-4 flex-grow overflow-y-auto md:pt-5 px-1 md:px-0"
//         >
//           <label className="block text-sm font-medium text-gray-700">
//             Did you experience any familial issues during your time in service?
//             <select
//               {...register("familialIssues", {
//                 required: "This field is required",
//               })}
//               className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border border-gray-300 uppercase rounded-md  text-sm ${errors.familialIssues ? "border-red-500" : ""}`}
//             >
//               <option value="">Select an option</option>
//               <option value="yes">Yes</option>
//               <option value="no">No</option>
//             </select>
//           </label>

//           {facingFamilialIssues === "yes" && (
//             <>
//               {/* Dates Of Incident */}
//               <label className="block text-sm font-medium text-gray-700">
//                 Dates Of Incident
//                 <input
//                   {...register("incidentDates", {
//                     required: "This field is required",
//                   })}
//                   type="date"
//                   className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border border-gray-300 rounded-md uppercase  text-sm [appearance:auto] [&::-webkit-calendar-picker-indicator]:bg-transparent [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-100 dark:[&::-webkit-calendar-picker-indicator]:invert ${errors.incidentDates ? "border-red-500" : ""}`}
//                 />
//                 {errors.incidentDates && (
//                   <span className="text-red-500 text-sm">
//                     {errors.incidentDates.message}
//                   </span>
//                 )}
//               </label>
//               {/* Location Of Incident */}
//               <label className="block text-sm font-medium text-gray-700">
//                 Location Of Incident
//                 <input
//                   {...register("incidentLocation", {
//                     required: "This field is required",
//                   })}
//                   type="text"
//                   className={`mt-1 block w-full p-2 uppercase dark:bg-white dark:border-black dark:text-black border border-gray-300 rounded-md  text-sm ${errors.incidentLocation ? "border-red-500" : ""}`}
//                   placeholder="Enter location"
//                 />
//                 {errors.incidentLocation && (
//                   <span className="text-red-500 text-sm">
//                     {errors.incidentLocation.message}
//                   </span>
//                 )}
//               </label>

//               <label className="block text-sm font-medium text-gray-700">
//                 Type Of Familial Issue
//                 <select
//                   {...register("issueType", {
//                     required: "This field is required",
//                   })}
//                   className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border border-gray-300 uppercase rounded-md text-sm ${
//                     errors.issueType ? "border-red-500" : ""
//                   }`}
//                 >
//                   <option value="" disabled>
//                     SELECT AN OPTION
//                   </option>
//                   <option value="issuesWithChildren">
//                     Issues With Children
//                   </option>
//                   <option value="divorce">Divorce</option>
//                   <option value="cheatingInfidelity">
//                     Cheating/Infidelity
//                   </option>
//                   <option value="other">Other</option>
//                 </select>
//                 {errors.issueType && (
//                   <span className="text-red-500 text-sm">
//                     {errors.issueType.message}
//                   </span>
//                 )}
//               </label>

//               {/* Names Of Anyone Involved In Incident (If Applicable) */}
//               <label className="block text-sm font-medium text-gray-700">
//                 Names Of Anyone Involved In Incident (If Applicable)
//                 <input
//                   {...register("involvedNames")}
//                   type="text"
//                   className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black uppercase border border-gray-300 rounded-md  text-sm ${errors.involvedNames ? "border-red-500" : ""}`}
//                   placeholder="Enter names"
//                 />
//                 {errors.involvedNames && (
//                   <span className="text-red-500 text-sm">
//                     {errors.involvedNames.message}
//                   </span>
//                 )}
//               </label>

//               {/* Specific Details Of Incident */}
//               <label className="block text-sm font-medium text-gray-700 ">
//                 Specific Details Of Incident
//                 <textarea
//                   {...register("incidentDetails", {
//                     required: "This field is required",
//                   })}
//                   className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black uppercase border border-gray-300 rounded-md  text-sm h-32 resize-none ${errors.incidentDetails ? "border-red-500" : ""}`}
//                   placeholder="Enter details here..."
//                 />
//                 {errors.incidentDetails && (
//                   <span className="text-red-500 text-sm">
//                     {errors.incidentDetails.message}
//                   </span>
//                 )}
//               </label>
//             </>
//           )}

//           <div className="flex justify-center gap-4 md:mt-20 mt-10 md:pb-0 items-center">
//             <div className="w-[165px] md:w-[200px]">
//               <Link
//                 to="#"
//                 onClick={() => window.history.back()}
//                 className="w-full block text-center bg-white text-blue-800 py-2 border border-blue-800 rounded-md hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 font-semibold"
//               >
//                 Back
//               </Link>
//             </div>

//             <div className="w-[150px] md:w-[200px]">
//               <button
//                 type="submit"
//                 className="w-full bg-[#B31942] text-white uppercase py-2 rounded-md hover:bg-[#aa2b4d] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-red-500 font-semibold"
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

// export default FamilialIssuesDetails;

import mentalLogo from "../../assets/mental_health_logo.png";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

const FamilialIssuesDetails = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const facingFamilialIssues = watch("familialIssues");

  const onSubmit = (data) => {
    console.log("familiar_issues", data);
    localStorage.setItem("familiar_issues", JSON.stringify(data));
    navigate("/comfirm_mental_health");
  };

  return (
    <div className="flex justify-center items-center min-h-[85vh] mt-10 md:mt-0">
      <div className="p-2 md:p-0 rounded-lg w-full max-w-4xl flex flex-col justify-between">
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

        {/* Form Section */}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-4 flex-grow md:mt-10 px-1 md:px-0"
        >
          {/* Main Question */}
          <label className="block text-sm font-medium text-gray-700">
            Did You Experience Any Familial Issues During Your Time In Service?
            <select
              defaultValue=""
              {...register("familialIssues", {
                required: "This field is required",
              })}
              className={`mt-1 block w-full text-[14px] p-2 border dark:bg-white dark:border-black dark:text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase ${
                errors.familialIssues ? "border-red-500" : ""
              }`}
            >
              <option value="" disabled>
                SELECT AN OPTION
              </option>
              <option value="yes">YES</option>
              <option value="no">NO</option>
            </select>
            {errors.familialIssues && (
              <p className="text-red-500 text-sm mt-1">
                {errors.familialIssues.message}
              </p>
            )}
          </label>

          {/* Conditional Fields if Yes */}
          {facingFamilialIssues === "yes" && (
            <>
              <label className="block text-sm font-medium text-gray-700">
                Dates Of Incident
                <input
                  type="date"
                  {...register("incidentDates", {
                    required: "This field is required",
                  })}
                  className={`mt-1 block w-full text-[14px] p-2 border dark:bg-white dark:border-black dark:text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase ${
                    errors.incidentDates ? "border-red-500" : ""
                  }`}
                />
                {errors.incidentDates && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.incidentDates.message}
                  </p>
                )}
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Location Of Incident
                <input
                  type="text"
                  placeholder="Enter location"
                  {...register("incidentLocation", {
                    required: "This field is required",
                  })}
                  className={`mt-1 block w-full text-[14px] p-2 border dark:bg-white dark:border-black dark:text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase ${
                    errors.incidentLocation ? "border-red-500" : ""
                  }`}
                />
                {errors.incidentLocation && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.incidentLocation.message}
                  </p>
                )}
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Type Of Familial Issue
                <select
                  defaultValue=""
                  {...register("issueType", {
                    required: "This field is required",
                  })}
                  className={`mt-1 block w-full text-[14px] p-2 border dark:bg-white dark:border-black dark:text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase ${
                    errors.issueType ? "border-red-500" : ""
                  }`}
                >
                  <option value="" disabled>
                    SELECT AN OPTION
                  </option>
                  <option value="issuesWithChildren">
                    ISSUES WITH CHILDREN
                  </option>
                  <option value="divorce">DIVORCE</option>
                  <option value="cheatingInfidelity">
                    CHEATING/INFIDELITY
                  </option>
                  <option value="other">OTHER</option>
                </select>
                {errors.issueType && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.issueType.message}
                  </p>
                )}
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Names Of Anyone Involved In Incident (If Applicable)
                <input
                  type="text"
                  placeholder="Enter names"
                  {...register("involvedNames")}
                  className="mt-1 block w-full text-[14px] p-2 border dark:bg-white dark:border-black dark:text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase"
                />
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Specific Details Of Incident
                <textarea
                  rows={5}
                  placeholder="Enter details here..."
                  {...register("incidentDetails", {
                    required: "This field is required",
                  })}
                  className={`mt-1 block w-full text-[14px] p-2 border dark:bg-white dark:border-black dark:text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase resize-none ${
                    errors.incidentDetails ? "border-red-500" : ""
                  }`}
                />
                {errors.incidentDetails && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.incidentDetails.message}
                  </p>
                )}
              </label>
            </>
          )}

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

export default FamilialIssuesDetails;
