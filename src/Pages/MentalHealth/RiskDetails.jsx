// import mentalLogo from "../../assets/mental_health_logo.png";
// import { Link, useNavigate } from "react-router-dom";
// import { useForm } from "react-hook-form";

// const RiskDetails = () => {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     watch,
//   } = useForm();
//   const navigate = useNavigate();

//   const livesAtRisk = watch("livesAtRisk");

//   const onSubmit = (data) => {
//     console.log("risk_details", data);
//     localStorage.setItem("risk_details", JSON.stringify(data));
//     navigate("/medical_position_details");
//   };

//   return (
//     <div className="flex justify-center items-center min-h-[85vh] md:min-h-screen bg-gray-100 pt-10 md:pb-10 mt-10 md:pt-20">
//       <div className="md:p-6 p-2 rounded-lg w-full max-w-4xl flex flex-col justify-between">
//         {/* Header Section */}
//         <div className="bg-[#002B5C] w-full rounded-lg p-6 mb-6 flex flex-col items-center mt-10 md:pt-0">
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
//           className="space-y-4 flex-grow md:pt-10 px-1 md:px-0"
//         >
//           {/* Lives At Risk */}
//           <label className="block text-sm font-medium text-gray-700">
//             Were Others Lives At Risk On A Day To Day Basis Due To The Nature Of
//             Your Job?
//             <select
//               {...register("livesAtRisk", {
//                 required: "This field is required",
//               })}
//               className={`mt-1 block w-full p-2 border border-gray-300 dark:bg-white dark:border-black dark:text-black uppercase rounded-md  text-sm ${errors.livesAtRisk ? "border-red-500" : ""}`}
//               defaultValue=""
//             >
//               <option value="" disabled>
//                 Select an option
//               </option>
//               <option value="yes">Yes</option>
//               <option value="no">No</option>
//             </select>
//             {errors.livesAtRisk && (
//               <span className="text-red-500 text-sm">
//                 {errors.livesAtRisk.message}
//               </span>
//             )}
//           </label>

//           {/* Show these only if "Yes" is selected */}
//           {livesAtRisk === "yes" && (
//             <>
//               {/* Job Assignment Dates */}
//               <label className="block text-sm font-medium text-gray-700">
//                 Dates Of Job Assignment
//                 <input
//                   {...register("jobAssignmentDates", {
//                     required: "This field is required",
//                   })}
//                   type="date"
//                   className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border border-gray-300 uppercase rounded-md text-sm [appearance:auto] [&::-webkit-calendar-picker-indicator]:bg-transparent [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-100 dark:[&::-webkit-calendar-picker-indicator]:invert ${errors.jobAssignmentDates ? "border-red-500" : ""}`}
//                 />
//                 {errors.jobAssignmentDates && (
//                   <span className="text-red-500 text-sm">
//                     {errors.jobAssignmentDates.message}
//                   </span>
//                 )}
//               </label>

//               {/* Type of Risk */}
//               <label className="block text-sm font-medium text-gray-700">
//                 Type Of Risk
//                 <select
//                   {...register("riskType", {
//                     required: "This field is required",
//                   })}
//                   className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border border-gray-300 uppercase rounded-md  text-sm ${errors.riskType ? "border-red-500" : ""}`}
//                   defaultValue=""
//                 >
//                   <option value="" disabled>
//                     Select risk type
//                   </option>
//                   <option value="weapon">Weapon-Related Risk</option>
//                   <option value="mechanical">
//                     Mechanical Failure [E.G., Vehicle, Machinery]
//                   </option>
//                   <option value="environmental">
//                     Environmental Hazard [E.G., Working In Extreme Conditions]
//                   </option>
//                   <option value="other">Other</option>
//                 </select>
//                 {errors.riskType && (
//                   <span className="text-red-500 text-sm">
//                     {errors.riskType.message}
//                   </span>
//                 )}
//               </label>

//               {/* Stressful Scenarios */}
//               <label className="block text-sm font-medium text-gray-700">
//                 Please Provide Any Particular Stressful Scenarios That Stood Out
//                 Or Occurred Related To Your Job.
//                 <textarea
//                   {...register("stressfulScenarios", {
//                     required: "This field is required",
//                   })}
//                   className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border border-gray-300 uppercase rounded-md  text-sm h-32 resize-none ${errors.stressfulScenarios ? "border-red-500" : ""}`}
//                   placeholder="Enter details here..."
//                 />
//                 {errors.stressfulScenarios && (
//                   <span className="text-red-500 text-sm">
//                     {errors.stressfulScenarios.message}
//                   </span>
//                 )}
//               </label>
//             </>
//           )}

//           {/* Buttons */}
//           <div className="flex justify-center gap-4 md:mt-20  pb-10 md:pb-0 items-center">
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

// export default RiskDetails;

import mentalLogo from "../../assets/mental_health_logo.png";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

const RiskDetails = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const livesAtRisk = watch("livesAtRisk");

  const onSubmit = (data) => {
    console.log("risk_details", data);
    localStorage.setItem("risk_details", JSON.stringify(data));
    navigate("/medical_position_details");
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
            Were Others' Lives At Risk On A Day-To-Day Basis Due To The Nature
            Of Your Job?
            <select
              defaultValue=""
              {...register("livesAtRisk", {
                required: "This field is required",
              })}
              className={`mt-1 block w-full text-[14px] p-2 border dark:bg-white dark:border-black dark:text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase ${
                errors.livesAtRisk ? "border-red-500" : ""
              }`}
            >
              <option value="" disabled>
                SELECT AN OPTION
              </option>
              <option value="yes">YES</option>
              <option value="no">NO</option>
            </select>
            {errors.livesAtRisk && (
              <p className="text-red-500 text-sm mt-1">
                {errors.livesAtRisk.message}
              </p>
            )}
          </label>

          {/* Conditional Fields if Yes */}
          {livesAtRisk === "yes" && (
            <>
              <label className="block text-sm font-medium text-gray-700">
                Dates Of Job Assignment
                <input
                  type="date"
                  {...register("jobAssignmentDates", {
                    required: "This field is required",
                  })}
                  className={`mt-1 block w-full text-[14px] p-2 border dark:bg-white dark:border-black dark:text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase ${
                    errors.jobAssignmentDates ? "border-red-500" : ""
                  }`}
                />
                {errors.jobAssignmentDates && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.jobAssignmentDates.message}
                  </p>
                )}
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Type Of Risk
                <select
                  defaultValue=""
                  {...register("riskType", {
                    required: "This field is required",
                  })}
                  className={`mt-1 block w-full text-[14px] p-2 border dark:bg-white dark:border-black dark:text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase ${
                    errors.riskType ? "border-red-500" : ""
                  }`}
                >
                  <option value="" disabled>
                    SELECT AN OPTION
                  </option>
                  <option value="weapon">WEAPON-RELATED RISK</option>
                  <option value="mechanical">
                    MECHANICAL FAILURE (E.G., VEHICLE, MACHINERY)
                  </option>
                  <option value="environmental">
                    ENVIRONMENTAL HAZARD (E.G., EXTREME CONDITIONS)
                  </option>
                  <option value="other">OTHER</option>
                </select>
                {errors.riskType && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.riskType.message}
                  </p>
                )}
              </label>

              <label className="block text-sm font-medium text-gray-700">
                Please Provide Any Particular Stressful Scenarios That Stood Out
                Or Occurred Related To Your Job
                <textarea
                  rows={5}
                  placeholder="Enter details here..."
                  {...register("stressfulScenarios", {
                    required: "This field is required",
                  })}
                  className={`mt-1 block w-full text-[14px] p-2 border dark:bg-white dark:border-black dark:text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase resize-none ${
                    errors.stressfulScenarios ? "border-red-500" : ""
                  }`}
                />
                {errors.stressfulScenarios && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.stressfulScenarios.message}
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

export default RiskDetails;
