// import mentalLogo from "../../assets/mental_health_logo.png";
// import { Link, useNavigate } from "react-router-dom";
// import { useForm } from "react-hook-form";

// const AbuseOfPowerDetails = () => {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     watch,
//   } = useForm();
//   const navigate = useNavigate();

//   const abuseOfPower = watch("abuseOfPower");

//   const onSubmit = (data) => {
//     console.log("abuse_power_details", data);
//     localStorage.setItem("abuse_power_details", JSON.stringify(data));
//     navigate("/dangerous_items_details");
//   };

//   return (
//     <div className="flex justify-center items-center min-h-[85vh]  md:min-h-screen bg-gray-100 pt-14 md:pt-32">
//       <div className="md:p-6 rounded-lg p-2 w-full max-w-4xl flex flex-col justify-between">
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
//           className="space-y-4 flex-grow md:pt-5 px-1 md:px-0"
//         >
//           {/* Did You Experience Any Abuse Of Power By A Superior? */}
//           <label className="block text-sm font-medium text-gray-700">
//             Did You Experience Any Abuse Of Power By A Superior?
//             <select
//               {...register("abuseOfPower", {
//                 required: "This field is required",
//               })}
//               className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border border-gray-300 uppercase rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm ${errors.abuseOfPower ? "border-red-500" : ""}`}
//             >
//               <option value="">SELECT AN OPTION</option>
//               <option value="yes">Yes</option>
//               <option value="no">No</option>
//             </select>
//             {errors.abuseOfPower && (
//               <span className="text-red-500 text-sm">
//                 {errors.abuseOfPower.message}
//               </span>
//             )}
//           </label>

//           {abuseOfPower === "yes" && (
//             <>
//               {/* Dates Of Incident */}
//               <label className="block text-sm font-medium text-gray-700">
//                 Dates Of Incident
//                 <input
//                   {...register("incidentDates", {
//                     required: "This field is required",
//                   })}
//                   type="date"
//                   className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border uppercase border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm [appearance:auto] [&::-webkit-calendar-picker-indicator]:bg-transparent [&::-webkit-calendar-picker-indicator]:cursor-pointer [&::-webkit-calendar-picker-indicator]:opacity-100 dark:[&::-webkit-calendar-picker-indicator]:invert ${errors.incidentDates ? "border-red-500" : ""}`}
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
//                   className={`mt-1 block w-full uppercase p-2 dark:bg-white dark:border-black dark:text-black border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm ${errors.incidentLocation ? "border-red-500" : ""}`}
//                   placeholder="Enter location"
//                 />
//                 {errors.incidentLocation && (
//                   <span className="text-red-500 text-sm">
//                     {errors.incidentLocation.message}
//                   </span>
//                 )}
//               </label>

//               {/* Type Of Abuse */}
//               <label className="block text-sm font-medium text-gray-700">
//                 Type Of Abuse
//                 <select
//                   {...register("abuseType", {
//                     required: "This field is required",
//                   })}
//                   className={`mt-1 block w-full p-2 uppercase border dark:bg-white dark:border-black dark:text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm ${errors.abuseType ? "border-red-500" : ""}`}
//                 >
//                   <option value="">Select an option</option>
//                   <option value="verbal">Verbal Abuse</option>
//                   <option value="physical">Physical Abuse</option>
//                   <option value="emotional">Emotional Abuse</option>
//                   <option value="sexual">Sexual Abuse</option>
//                   <option value="other">Other</option>
//                 </select>
//                 {errors.abuseType && (
//                   <span className="text-red-500 text-sm">
//                     {errors.abuseType.message}
//                   </span>
//                 )}
//               </label>
//               {/* Names Of Anyone Involved In Incident (If Applicable) */}
//               <label className="block text-sm font-medium text-gray-700">
//                 Names Of Anyone Involved In Incident (If Applicable)
//                 <input
//                   {...register("involvedNames")}
//                   type="text"
//                   className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border uppercase border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm ${errors.involvedNames ? "border-red-500" : ""}`}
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
//                   className={`mt-1 block w-full p-2 dark:bg-white dark:border-black dark:text-black border uppercase border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm h-32 resize-none ${errors.incidentDetails ? "border-red-500" : ""}`}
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

//           {/* Buttons */}
//           <div className="flex justify-center gap-4 md:mt-20 pb-8 md:pb-0 items-center">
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

// export default AbuseOfPowerDetails;

import mentalLogo from "../../assets/mental_health_logo.png";
import { Link, useNavigate } from "react-router-dom";
import { useForm } from "react-hook-form";

const AbuseOfPowerDetails = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm();

  const navigate = useNavigate();
  const abuseOfPower = watch("abuseOfPower");

  const onSubmit = (data) => {
    console.log("abuse_power_details", data);
    localStorage.setItem("abuse_power_details", JSON.stringify(data));
    navigate("/dangerous_items_details");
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
            Did You Experience Any Abuse Of Power By A Superior?
            <select
              defaultValue=""
              {...register("abuseOfPower", {
                required: "This field is required",
              })}
              className={`mt-1 block w-full text-[14px] p-2 border dark:bg-white dark:border-black dark:text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase ${
                errors.abuseOfPower ? "border-red-500" : ""
              }`}
            >
              <option value="" disabled>
                SELECT AN OPTION
              </option>
              <option value="yes">YES</option>
              <option value="no">NO</option>
            </select>
            {errors.abuseOfPower && (
              <p className="text-red-500 text-sm mt-1">
                {errors.abuseOfPower.message}
              </p>
            )}
          </label>

          {/* Conditional Fields if Yes */}
          {abuseOfPower === "yes" && (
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
                Type Of Abuse
                <select
                  defaultValue=""
                  {...register("abuseType", {
                    required: "This field is required",
                  })}
                  className={`mt-1 block w-full text-[14px] p-2 border dark:bg-white dark:border-black dark:text-black border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 uppercase ${
                    errors.abuseType ? "border-red-500" : ""
                  }`}
                >
                  <option value="" disabled>
                    SELECT AN OPTION
                  </option>
                  <option value="verbal">VERBAL ABUSE</option>
                  <option value="physical">PHYSICAL ABUSE</option>
                  <option value="emotional">EMOTIONAL ABUSE</option>
                  <option value="sexual">SEXUAL ABUSE</option>
                  <option value="other">OTHER</option>
                </select>
                {errors.abuseType && (
                  <p className="text-red-500 text-sm mt-1">
                    {errors.abuseType.message}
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

export default AbuseOfPowerDetails;
