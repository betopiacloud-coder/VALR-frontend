// import { useEffect } from "react";

// export default function Step5Address({ register, errors, watch, setValue }) {
//   const permanent = watch("adress_changes_PERMANENT");
//   const temporary = watch("adress_changes_TEMPORARY");

//   useEffect(() => {
//     setValue("adress_changes_PERMANENT", false);
//     setValue("adress_changes_TEMPORARY", false);
//   }, [setValue]);

//   const handleChange = (type) => {
//     if (type === "permanent") {
//       setValue("adress_changes_PERMANENT", true);
//       setValue("adress_changes_TEMPORARY", false);
//     } else if (type === "temporary") {
//       setValue("adress_changes_TEMPORARY", true);
//       setValue("adress_changes_PERMANENT", false);
//     }
//   };

//   return (
//     <div className="space-y-4">
//       <div className="form-control md:flex items-center gap-6">
//         <div className="basis-6/12">
//           <label className="label">
//             <span className="label-text font-medium md:text-base text-[12px] pb-1 dark:text-black">
//               Street Address
//             </span>
//           </label>
//           <input
//             type="text"
//             {...register("veterans_mailing_address", {
//               required: "Street Address is required",
//             })}
//             className="input input-bordered w-full py-5 dark:bg-white uppercase dark:border-black dark:text-black"
//             placeholder="No. & Street"
//           />
//           {errors.veterans_mailing_address && (
//             <p className="text-error text-sm mt-1">
//               {errors.veterans_mailing_address.message}
//             </p>
//           )}
//         </div>

//         <div className="basis-6/12">
//           <label className="label">
//             <span className="label-text font-medium md:text-base text-[12px] pb-1 dark:text-black">
//               APT./UNIT NUMBER <span className="text-gray-500">(Optional)</span>
//             </span>
//           </label>
//           <input
//             type="text"
//             {...register("veterans_apt_unit")}
//             className="input input-bordered w-full py-5 dark:bg-white uppercase dark:border-black dark:text-black"
//             placeholder="Apt./Unit number"
//           />
//         </div>
//       </div>

//       <div className="form-control">
//         <label className="label">
//           <span className="label-text font-medium md:text-base text-[12px] pb-1 dark:text-black">
//             City
//           </span>
//         </label>
//         <input
//           type="text"
//           {...register("veterans_city", {
//             required: "City is required",
//           })}
//           className="input input-bordered w-full py-5 dark:bg-white dark:border-black dark:text-black uppercase"
//           placeholder="City"
//         />
//         {errors.veterans_city && (
//           <p className="text-error text-sm mt-1">
//             {errors.veterans_city.message}
//           </p>
//         )}
//       </div>

//       {/* State & Country */}
//       <div className="grid md:grid-cols-2 gap-6">
//         <div>
//           <label className="label">
//             <span className="label-text font-medium md:text-base text-[12px] pb-1 dark:text-black">
//               State
//             </span>
//           </label>
//           <input
//             type="text"
//             maxLength={2}
//             {...register("veterans_state", {
//               required: "State is required",
//             })}
//             className="input input-bordered w-full py-5 dark:bg-white dark:border-black dark:text-black uppercase"
//             placeholder="State"
//           />
//           {errors.veterans_state && (
//             <p className="text-error text-sm mt-1">
//               {errors.veterans_state.message}
//             </p>
//           )}
//         </div>

//         <div>
//           <label className="label">
//             <span className="label-text font-medium md:text-base text-[12px] pb-1 dark:text-black">
//               Country
//             </span>
//           </label>
//           <input
//             type="text"
//             maxLength={2}
//             {...register("veterans_country")}
//             className="input input-bordered w-full py-5 dark:bg-white dark:border-black dark:text-black uppercase"
//             placeholder="Country"
//           />
//         </div>
//       </div>

//       <div className="md:flex items-center gap-5">
//         <div className="form-control basis-6/12">
//           <label className="label">
//             <span className="label-text font-medium md:text-base text-[12px] pb-1 dark:text-black">
//               ZIP Code (First 5 digits)
//             </span>
//           </label>
//           <input
//             type="text"
//             inputMode="numeric"
//             maxLength={5}
//             placeholder="12345"
//             {...register("veterans_zip_code", {
//               required: "ZIP Code is required",
//               pattern: { value: /^\d{5}$/, message: "Must be 5 digits" },
//             })}
//             className="input input-bordered w-full py-5 dark:bg-white dark:border-black dark:text-black"
//             onInput={(e) => {
//               e.target.value = e.target.value.replace(/\D/g, "").slice(0, 5);
//             }}
//           />
//           {errors.veterans_zip_code && (
//             <p className="text-error text-sm mt-1">
//               {errors.veterans_zip_code.message}
//             </p>
//           )}
//         </div>

//         <div className="form-control basis-6/12">
//           <label className="label">
//             <span className="label-text font-medium md:text-base text-[12px] pb-1 dark:text-black">
//               Postal Code <span className="text-gray-500">(Optional)</span>
//             </span>
//           </label>
//           <input
//             type="text"
//             inputMode="numeric"
//             maxLength={4}
//             placeholder="1234"
//             {...register("veterans_postal_code", {
//               pattern: { value: /^\d{4}$/, message: "Must be 4 digits" },
//             })}
//             className="input input-bordered w-full py-5 dark:bg-white dark:border-black dark:text-black"
//             onInput={(e) => {
//               e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4);
//             }}
//           />
//         </div>
//       </div>
//     </div>
//   );
// }

import { useEffect } from "react";

export default function Step5Address({ register, errors, watch, setValue }) {
  const permanent = watch("adress_changes_PERMANENT");
  const temporary = watch("adress_changes_TEMPORARY");

  useEffect(() => {
    setValue("adress_changes_PERMANENT", false);
    setValue("adress_changes_TEMPORARY", false);
  }, [setValue]);

  const handleChange = (type) => {
    if (type === "permanent") {
      setValue("adress_changes_PERMANENT", true);
      setValue("adress_changes_TEMPORARY", false);
    } else if (type === "temporary") {
      setValue("adress_changes_TEMPORARY", true);
      setValue("adress_changes_PERMANENT", false);
    }
  };

  return (
    <div className="space-y-2">
      <div className="md:flex items-start gap-6">
        {/* Street Address */}
        <div className="basis-6/12">
          <label className="label">
            <span className="label-text font-medium md:text-base text-[12px] pb-1 dark:text-black">
              STREET ADDRESS
            </span>
          </label>
          <input
            type="text"
            {...register("veterans_mailing_address", {
              required: "Street Address is required",
            })}
            className={`input input-bordered w-full py-5 dark:bg-white uppercase dark:border-black dark:text-black ${
              errors.veterans_mailing_address ? "border-red-500" : ""
            }`}
            placeholder="No. & Street"
          />
          {/* Reserve space for error message */}
          <div className="min-h-[32px] py-1">
            {errors.veterans_mailing_address && (
              <p className="text-red-500 text-[12px] uppercase font-medium">
                {errors.veterans_mailing_address.message}
              </p>
            )}
          </div>
        </div>

        {/* Apt/Unit Number */}
        <div className="basis-6/12">
          <label className="label">
            <span className="label-text font-medium md:text-base text-[12px] pb-1 dark:text-black">
              APT./UNIT NUMBER <span className="text-gray-500">(OPTIONAL)</span>
            </span>
          </label>
          <input
            type="text"
            {...register("veterans_apt_unit")}
            className="input input-bordered w-full py-5 dark:bg-white uppercase dark:border-black dark:text-black"
            placeholder="Apt./Unit number"
          />
          {/* Empty spacer to align with the left column's error space */}
          <div className="min-h-[32px]" />
        </div>
      </div>

      {/* City */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-medium md:text-base text-[12px] pb-1 dark:text-black">
            CITY
          </span>
        </label>
        <input
          type="text"
          {...register("veterans_city", {
            required: "City is required",
          })}
          className={`input input-bordered w-full py-5 dark:bg-white dark:border-black dark:text-black uppercase ${
            errors.veterans_city ? "border-red-500" : ""
          }`}
          placeholder="City"
        />
        <div className="min-h-[32px] py-1">
          {errors.veterans_city && (
            <p className="text-red-500 text-[12px] uppercase font-medium">
              {errors.veterans_city.message}
            </p>
          )}
        </div>
      </div>

      {/* State & Country */}
      <div className="grid md:grid-cols-2 gap-6">
        <div>
          <label className="label">
            <span className="label-text font-medium md:text-base text-[12px] pb-1 dark:text-black">
              STATE
            </span>
          </label>
          <input
            type="text"
            maxLength={2}
            {...register("veterans_state", {
              required: "State is required",
            })}
            className={`input input-bordered w-full py-5 dark:bg-white dark:border-black dark:text-black uppercase ${
              errors.veterans_state ? "border-red-500" : ""
            }`}
            placeholder="State"
          />
          <div className="min-h-[32px] py-1">
            {errors.veterans_state && (
              <p className="text-red-500 text-[12px] uppercase font-medium">
                {errors.veterans_state.message}
              </p>
            )}
          </div>
        </div>

        <div>
          <label className="label">
            <span className="label-text font-medium md:text-base text-[12px] pb-1 dark:text-black">
              COUNTRY
            </span>
          </label>
          <input
            type="text"
            maxLength={2}
            {...register("veterans_country", {
              required: "Country is required",
            })}
            className="input input-bordered w-full py-5 dark:bg-white dark:border-black dark:text-black uppercase"
            placeholder="Country"
          />
          <div className="min-h-[32px] py-1">
            {errors.veterans_country && (
              <p className="text-red-500 text-[12px] uppercase font-medium">
                {errors.veterans_country.message}
              </p>
            )}
          </div>
          <div className="min-h-[32px]" />
        </div>
      </div>

      {/* ZIP & Postal */}
      <div className="md:flex items-start gap-5">
        <div className="form-control basis-6/12">
          <label className="label">
            <span className="label-text font-medium md:text-base text-[12px] pb-1 dark:text-black">
              ZIP CODE (FIRST 5 DIGITS)
            </span>
          </label>
          <input
            type="text"
            inputMode="numeric"
            maxLength={5}
            placeholder="12345"
            {...register("veterans_zip_code", {
              required: "ZIP Code is required",
              pattern: { value: /^\d{5}$/, message: "Must be 5 digits" },
            })}
            className={`input input-bordered w-full py-5 dark:bg-white dark:border-black dark:text-black ${
              errors.veterans_zip_code ? "border-red-500" : ""
            }`}
            onInput={(e) => {
              e.target.value = e.target.value.replace(/\D/g, "").slice(0, 5);
            }}
          />
          <div className="min-h-[32px] py-1">
            {errors.veterans_zip_code && (
              <p className="text-red-500 text-[12px] uppercase font-medium">
                {errors.veterans_zip_code.message}
              </p>
            )}
          </div>
        </div>

        <div className="form-control basis-6/12">
          <label className="label">
            <span className="label-text font-medium md:text-base text-[12px] pb-1 dark:text-black">
              POSTAL CODE <span className="text-gray-500">(OPTIONAL)</span>
            </span>
          </label>
          <input
            type="text"
            inputMode="numeric"
            maxLength={4}
            placeholder="1234"
            {...register("veterans_postal_code", {
              pattern: { value: /^\d{4}$/, message: "Must be 4 digits" },
            })}
            className={`input input-bordered w-full py-5 dark:bg-white dark:border-black dark:text-black ${
              errors.veterans_postal_code ? "border-red-500" : ""
            }`}
            onInput={(e) => {
              e.target.value = e.target.value.replace(/\D/g, "").slice(0, 4);
            }}
          />
          {/* <div className="min-h-[32px] py-1">
            {errors.veterans_postal_code && (
              <p className="text-red-500 text-[12px] uppercase font-medium">
                {errors.veterans_postal_code.message}
              </p>
            )}
          </div> */}
        </div>
      </div>
    </div>
  );
}
