// import { useEffect } from "react";
// import PhoneInput from "react-phone-input-2";
// import "react-phone-input-2/lib/style.css";

// export default function Step2PhoneNumbers({
//   register,
//   errors,
//   setValue,
//   watch,
//   trigger,
// }) {
//   const internationalPhoneNumber = watch("veterans_international_phone");

//   useEffect(() => {
//     if (internationalPhoneNumber) {
//       setValue("veterans_international_phone", internationalPhoneNumber, {
//         shouldValidate: true,
//       });
//     }
//   }, [internationalPhoneNumber, setValue]);

//   return (
//     <div className="space-y-6">
//       <div className="form-control">
//         <label className="label">
//           <span className="label-text font-medium md:text-base dark:text-black text-[12px] pb-1">
//             International Phone Number
//           </span>
//         </label>

//         <PhoneInput
//           country={"us"}
//           value={internationalPhoneNumber}
//           onChange={(phone) => {
//             const cleanedPhone = phone.replace(/\s+/g, "");
//             setValue("veterans_international_phone", cleanedPhone, {
//               shouldValidate: true,
//               shouldDirty: true,
//             });
//             trigger("veterans_international_phone");
//           }}
//           inputProps={{
//             name: "veterans_international_phone",
//             required: true,
//             className:
//               "input input-bordered w-full dark:bg-white dark:border-black dark:text-black py-5 pl-12",
//           }}
//           containerClass="w-full"
//           buttonClass="!bg-white !text-black" // force dropdown area to have white background and black text
//           dropdownClass="!bg-white !text-black" // force dropdown menu text to be black
//           specialLabel={false}
//         />

//         <input
//           type="hidden"
//           {...register("veterans_international_phone", {
//             required: "Input valid number",
//           })}
//         />

//         {errors["veterans_international_phone"] && (
//           <label className="label">
//             <span className="label-text-alt text-error text-sm pt-1">
//               {errors["veterans_international_phone"].message}
//             </span>
//           </label>
//         )}
//       </div>
//     </div>
//   );
// }

// import { useEffect, useRef } from "react";
// import PhoneInput from "react-phone-input-2";
// import "react-phone-input-2/lib/style.css";

// export default function Step2PhoneNumbers({
//   register,
//   errors,
//   setValue,
//   watch,
//   trigger,
//   control,
// }) {
//   const internationalPhoneNumber = watch("veterans_international_phone");

//   const ssn1Ref = useRef(null);
//   const ssn2Ref = useRef(null);
//   const ssn3Ref = useRef(null);

//   const ssn1 = watch("veterans_ssn_part1") || "";
//   const ssn2 = watch("veterans_ssn_part2") || "";
//   const ssn3 = watch("veterans_ssn_part3") || "";

//   useEffect(() => {
//     if (ssn1.length === 3) ssn2Ref.current?.focus();
//     if (ssn2.length === 2) ssn3Ref.current?.focus();
//   }, [ssn1, ssn2]);

//   const handleSSNInput = (e, fieldName, maxLength, nextRef) => {
//     let value = e.target.value.replace(/[^0-9]/g, "").slice(0, maxLength);

//     setValue(fieldName, value, { shouldValidate: true, shouldDirty: true });

//     if (value.length === maxLength && nextRef?.current) {
//       nextRef.current.focus();
//     }
//   };

//   const blockTextPaste = (e) => {
//     const pasted = (e.clipboardData || window.clipboardData).getData("text");
//     if (!/^\d*$/.test(pasted)) e.preventDefault();
//   };

//   const blockNonNumericKeys = (e) => {
//     if (!/[0-9]|Backspace|Delete|Tab|ArrowLeft|ArrowRight/.test(e.key)) {
//       e.preventDefault();
//     }
//   };

//   // Trigger validation on mount & when values change
//   useEffect(() => {
//     trigger([
//       "veterans_ssn_part1",
//       "veterans_ssn_part2",
//       "veterans_ssn_part3",
//     ]);
//   }, [ssn1, ssn2, ssn3, trigger]);

//   return (
//     <div className="space-y-8">
//       {/* Phone Number - unchanged */}
//       <div className="form-control">
//         <label className="label">
//           <span className="label-text font-medium md:text-base dark:text-black text-[12px] pb-1">
//             International Phone Number
//           </span>
//         </label>

//         <PhoneInput
//           country={"us"}
//           value={internationalPhoneNumber || ""}
//           onChange={(phone) => {
//             const cleanedPhone = phone.replace(/[^0-9]/g, "");
//             setValue("veterans_international_phone", cleanedPhone, {
//               shouldValidate: true,
//               shouldDirty: true,
//             });
//             trigger("veterans_international_phone");
//           }}
//           inputProps={{
//             name: "veterans_international_phone",
//             required: true,
//             className:
//               "input input-bordered w-full dark:bg-white dark:border-black dark:text-black py-5 pl-12",
//           }}
//           containerClass="w-full"
//           buttonClass="!bg-white !text-black"
//           dropdownClass="!bg-white !text-black"
//           specialLabel={false}
//         />

//         <input
//           type="hidden"
//           {...register("veterans_international_phone", {
//             required: "Input valid number",
//           })}
//         />

//         {errors["veterans_international_phone"] && (
//           <label className="label">
//             <span className="label-text-alt text-error text-sm pt-1">
//               {errors["veterans_international_phone"]?.message}
//             </span>
//           </label>
//         )}
//       </div>

//       <div className="flex items-center md:justify-between md:gap-10">
//         <div className="form-control basis-6/12">
//           <label className="label">
//             <span className="label-text font-medium md:text-base dark:text-black text-[12px] pb-1">
//               Veteran's Social Security Number
//             </span>
//           </label>

//           <div className="flex items-center gap-3 justify-center md:justify-start">
//             <input
//               type="text"
//               inputMode="numeric"
//               maxLength={3}
//               placeholder="123"
//               value={ssn1}
//               ref={ssn1Ref}
//               className={`input input-bordered w-24 text-center text-lg  tracking-widest dark:bg-white text-[12px] dark:text-black dark:border-black remove-arrow ${
//                 errors.veterans_ssn_part1
//                   ? "input-error border-red-500"
//                   : ""
//               }`}
//               onChange={(e) =>
//                 handleSSNInput(e, "veterans_ssn_part1", 3, ssn2Ref)
//               }
//               onPaste={blockTextPaste}
//               onKeyPress={blockNonNumericKeys}
//               {...register("veterans_ssn_part1", {
//                 required: "First 3 digits required",
//                 pattern: {
//                   value: /^\d{3}$/,
//                   message: "Must be exactly 3 digits",
//                 },
//               })}
//             />

//             <span className="text-2xl font-light text-gray-500">–</span>

//             <input
//               type="text"
//               inputMode="numeric"
//               maxLength={2}
//               placeholder="45"
//               value={ssn2}
//               ref={ssn2Ref}
//               className={`input input-bordered w-20 text-center text-lg  dark:bg-white dark:text-black dark:border-black ${
//                 errors.veterans_ssn_part2
//                   ? "input-error border-red-500"
//                   : ""
//               }`}
//               onChange={(e) =>
//                 handleSSNInput(e, "veterans_ssn_part2", 2, ssn3Ref)
//               }
//               onPaste={blockTextPaste}
//               onKeyPress={blockNonNumericKeys}
//               {...register("veterans_ssn_part2", {
//                 required: "Middle 2 digits required",
//                 pattern: {
//                   value: /^\d{2}$/,
//                   message: "Must be exactly 2 digits",
//                 },
//               })}
//             />

//             <span className="text-2xl font-light text-gray-500">–</span>

//             <input
//               type="text"
//               inputMode="numeric"
//               maxLength={4}
//               placeholder="6789"
//               value={ssn3}
//               ref={ssn3Ref}
//               className={`input input-bordered w-28 text-center text-lg  dark:bg-white dark:text-black dark:border-black ${
//                 errors.veterans_ssn_part3
//                   ? "input-error border-red-500"
//                   : ""
//               }`}
//               onChange={(e) =>
//                 handleSSNInput(e, "veterans_ssn_part3", 4, null)
//               }
//               onPaste={blockTextPaste}
//               onKeyPress={blockNonNumericKeys}
//               {...register("veterans_ssn_part3", {
//                 required: "Last 4 digits required",
//                 pattern: {
//                   value: /^\d{4}$/,
//                   message: "Must be exactly 4 digits",
//                 },
//               })}
//             />
//           </div>
//         </div>

//         <div className="basis-6/12">
//           <label className="label p-0">
//             <span className="label-text font-medium md:text-base text-[12px] dark:text-black pb-1">
//               Service number / dod id Number (if application)
//             </span>
//           </label>

//           <input
//             type="text"
//             placeholder="+1 234 567 890"
//             className="input input-bordered w-full dark:bg-white dark:border-black dark:text-black"
//             {...register("veterans_international_phone.0", {
//               required: "Please enter a valid phone number",
//               pattern: {
//                 value: /^\+?[0-9\s\-]{7,20}$/,
//                 message: "Enter a valid international phone number",
//               },
//             })}
//           />

//           {errors?.veterans_international_phone?.[0] && (
//             <p className="text-red-500 text-xs mt-1">
//               {errors.veterans_international_phone.message}
//             </p>
//           )}
//         </div>

//         {(errors.veterans_ssn_part1 ||
//           errors.veterans_ssn_part2 ||
//           errors.veterans_ssn_part3) && (
//           <div className="mt-2">
//             <span className="text-error text-sm font-medium">
//               {errors.veterans_ssn_part1?.message ||
//                 errors.veterans_ssn_part2?.message ||
//                 errors.veterans_ssn_part3?.message ||
//                 "Please complete all 9 digits of SSN"}
//             </span>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

// import { useEffect, useRef } from "react";
// import PhoneInput from "react-phone-input-2";
// import "react-phone-input-2/lib/style.css";

// export default function Step2PhoneNumbers({
//   register,
//   errors,
//   setValue,
//   watch,
//   trigger,
//   control,
// }) {
//   const internationalPhoneNumber = watch("veterans_international_phone");

//   const ssn1Ref = useRef(null);
//   const ssn2Ref = useRef(null);
//   const ssn3Ref = useRef(null);

//   const ssn1 = watch("veterans_ssn_part1") || "";
//   const ssn2 = watch("veterans_ssn_part2") || "";
//   const ssn3 = watch("veterans_ssn_part3") || "";

//   useEffect(() => {
//     if (ssn1.length === 3) ssn2Ref.current?.focus();
//     if (ssn2.length === 2) ssn3Ref.current?.focus();
//   }, [ssn1, ssn2]);

//   const handleSSNInput = (e, fieldName, maxLength, nextRef) => {
//     let value = e.target.value.replace(/[^0-9]/g, "").slice(0, maxLength);

//     setValue(fieldName, value, { shouldValidate: true, shouldDirty: true });

//     if (value.length === maxLength && nextRef?.current) {
//       nextRef.current.focus();
//     }
//   };

//   const blockTextPaste = (e) => {
//     const pasted = (e.clipboardData || window.clipboardData).getData("text");
//     if (!/^\d*$/.test(pasted)) e.preventDefault();
//   };

//   const blockNonNumericKeys = (e) => {
//     if (
//       !/[0-9]|Backspace|Delete|Tab|ArrowLeft|ArrowRight|Enter|Escape/.test(
//         e.key
//       )
//     ) {
//       e.preventDefault();
//     }
//   };

//   useEffect(() => {
//     trigger([
//       "veterans_ssn_part1",
//       "veterans_ssn_part2",
//       "veterans_ssn_part3",
//     ]);
//   }, [ssn1, ssn2, ssn3, trigger]);

//   const hasSSNError =
//     errors.veterans_ssn_part1 ||
//     errors.veterans_ssn_part2 ||
//     errors.veterans_ssn_part3;

//   return (
//     <div className="space-y-8">
//       {/* Phone Number */}
//       <div className="form-control">
//         <label className="label">
//           <span className="label-text font-medium md:text-base dark:text-black text-[12px] pb-1">
//             International Phone Number
//           </span>
//         </label>

//         <PhoneInput
//           country={"us"}
//           value={internationalPhoneNumber || ""}
//           onChange={(phone) => {
//             const cleanedPhone = phone.replace(/[^0-9]/g, "");
//             setValue("veterans_international_phone", cleanedPhone, {
//               shouldValidate: true,
//               shouldDirty: true,
//             });
//             trigger("veterans_international_phone");
//           }}
//           inputProps={{
//             name: "veterans_international_phone",
//             required: true,
//             className:
//               "input input-bordered w-full dark:bg-white dark:border-black dark:text-black py-5 pl-12",
//           }}
//           containerClass="w-full"
//           buttonClass="!bg-white !text-black"
//           dropdownClass="!bg-white !text-black"
//           specialLabel={false}
//         />

//         <input
//           type="hidden"
//           {...register("veterans_international_phone", {
//             required: "Input valid number",
//           })}
//         />

//         {errors["veterans_international_phone"] && (
//           <label className="label">
//             <span className="label-text-alt text-error text-sm pt-1">
//               {errors["veterans_international_phone"]?.message}
//             </span>
//           </label>
//         )}
//       </div>

//       <div className="form-control">
//         <label className="label">
//           <span className="label-text font-medium md:text-base dark:text-black text-[12px] pb-1">
//             Local Phone Number
//           </span>
//         </label>

//         <input
//           type="hidden"
//           {...register("veterans_international_phone", {
//             required: "Input valid number",
//           })}
//         />

//         {errors["veterans_international_phone"] && (
//           <label className="label">
//             <span className="label-text-alt text-error text-sm pt-1">
//               {errors["veterans_international_phone"]?.message}
//             </span>
//           </label>
//         )}
//       </div>
//       <div className="flex flex-col md:flex-row md:items-start md:justify-between md:gap-10 gap-6">
//         <div className="form-control md:basis-6/12">
//           <label className="label">
//             <span className="label-text font-medium md:text-base dark:text-black text-[12px] pb-1">
//               Veteran's Social Security Number
//             </span>
//           </label>

//           <div className="flex items-center gap-3 justify-center md:justify-start">
//             <input
//               type="text"
//               inputMode="numeric"
//               maxLength={3}
//               placeholder="123"
//               value={ssn1}
//               ref={ssn1Ref}
//               className={`input input-bordered w-24 text-center text-lg tracking-widest dark:bg-white text-[12px] dark:text-black dark:border-black remove-arrow ${
//                 errors.veterans_ssn_part1
//                   ? "input-error border-red-500"
//                   : ""
//               }`}
//               onChange={(e) =>
//                 handleSSNInput(e, "veterans_ssn_part1", 3, ssn2Ref)
//               }
//               onPaste={blockTextPaste}
//               onKeyDown={blockNonNumericKeys}
//               {...register("veterans_ssn_part1", {
//                 required: "First 3 digits required",
//                 pattern: {
//                   value: /^\d{3}$/,
//                   message: "Must be exactly 3 digits",
//                 },
//               })}
//             />

//             <span className="text-lg font-light text-gray-500">–</span>

//             <input
//               type="text"
//               inputMode="numeric"
//               maxLength={2}
//               placeholder="45"
//               value={ssn2}
//               ref={ssn2Ref}
//               className={`input input-bordered w-20 text-center text-base dark:bg-white dark:text-black dark:border-black ${
//                 errors.veterans_ssn_part2
//                   ? "input-error border-red-500"
//                   : ""
//               }`}
//               onChange={(e) =>
//                 handleSSNInput(e, "veterans_ssn_part2", 2, ssn3Ref)
//               }
//               onPaste={blockTextPaste}
//               onKeyDown={blockNonNumericKeys}
//               {...register("veterans_ssn_part2", {
//                 required: "Middle 2 digits required",
//                 pattern: {
//                   value: /^\d{2}$/,
//                   message: "Must be exactly 2 digits",
//                 },
//               })}
//             />

//             <span className="text-lg font-light text-gray-500">–</span>

//             <input
//               type="text"
//               inputMode="numeric"
//               maxLength={4}
//               placeholder="6789"
//               value={ssn3}
//               ref={ssn3Ref}
//               className={`input input-bordered w-28 text-center text-base dark:bg-white dark:text-black dark:border-black ${
//                 errors.veterans_ssn_part3
//                   ? "input-error border-red-500"
//                   : ""
//               }`}
//               onChange={(e) =>
//                 handleSSNInput(e, "veterans_ssn_part3", 4, null)
//               }
//               onPaste={blockTextPaste}
//               onKeyDown={blockNonNumericKeys}
//               {...register("veterans_ssn_part3", {
//                 required: "Last 4 digits required",
//                 pattern: {
//                   value: /^\d{4}$/,
//                   message: "Must be exactly 4 digits",
//                 },
//               })}
//             />
//           </div>

//           {/* SSN Error Messages */}
//           {hasSSNError && (
//             <label className="label pt-2">
//               <span className="label-text-alt text-error text-sm">
//                 {errors.veterans_ssn_part1?.message ||
//                   errors.veterans_ssn_part2?.message ||
//                   errors.veterans_ssn_part3?.message ||
//                   "Please complete all 9 digits of SSN"}
//               </span>
//             </label>
//           )}
//         </div>

//         {/* Service number / dod id Number */}
//         <div className="form-control md:basis-6/12">
//           <label className="label">
//             <span className="label-text font-medium md:text-base text-[12px] dark:text-black pb-1">
//               Service number / DOD ID Number (if applicable)
//             </span>
//           </label>

//           <input
//             type="number"
//             placeholder="Enter service or DOD ID number"
//             className="input input-bordered text-base w-full dark:bg-white dark:border-black dark:text-black"
//             {...register("veterans_service_number", {
//               pattern: {
//                 value: /^[a-zA-Z0-9\s\-]*$/,
//                 message: "Enter a valid service or DOD ID number",
//               },
//             })}
//           />

//           {errors?.veterans_service_number && (
//             <label className="label">
//               <span className="label-text-alt text-error text-sm pt-1">
//                 {errors.veterans_service_number.message}
//               </span>
//             </label>
//           )}
//         </div>
//       </div>
//     </div>
//   );
// }

import { useEffect, useRef } from "react";
import PhoneInput from "react-phone-input-2";
import "react-phone-input-2/lib/style.css";

export default function Step2PhoneNumbers({
  register,
  errors,
  setValue,
  watch,
  trigger,
  control,
}) {
  const internationalPhoneNumber = watch("veterans_international_phone");
  const localPhoneNumber = watch("local_phone_number") || "";

  const ssn1Ref = useRef(null);
  const ssn2Ref = useRef(null);
  const ssn3Ref = useRef(null);
  const phone1Ref = useRef(null);
  const phone2Ref = useRef(null);
  const phone3Ref = useRef(null);

  const ssn1 = watch("veterans_ssn_part1") || "";
  const ssn2 = watch("veterans_ssn_part2") || "";
  const ssn3 = watch("veterans_ssn_part3") || "";
  const phone1 = watch("veterans_telephone_area_code") || "";
  const phone2 = watch("veterans_telephone_operator_code") || "";
  const phone3 = watch("veterans_telephone_line_number") || "";

  useEffect(() => {
    if (ssn1.length === 3) ssn2Ref.current?.focus();
    if (ssn2.length === 2) ssn3Ref.current?.focus();
  }, [ssn1, ssn2]);

  useEffect(() => {
    if (phone1.length === 3) phone2Ref.current?.focus();
    if (phone2.length === 3) phone3Ref.current?.focus();
  }, [phone1, phone2]);

  const handleInput = (e, fieldName, maxLength, nextRef) => {
    let value = e.target.value.replace(/[^0-9]/g, "").slice(0, maxLength);

    setValue(fieldName, value, { shouldValidate: true, shouldDirty: true });

    if (value.length === maxLength && nextRef?.current) {
      nextRef.current.focus();
    }
  };

  const blockTextPaste = (e) => {
    const pasted = (e.clipboardData || window.clipboardData).getData("text");
    if (!/^\d*$/.test(pasted)) e.preventDefault();
  };

  const blockNonNumericKeys = (e) => {
    if (
      !/[0-9]|Backspace|Delete|Tab|ArrowLeft|ArrowRight|Enter|Escape/.test(
        e.key
      )
    ) {
      e.preventDefault();
    }
  };

  useEffect(() => {
    const fullPhone = `${phone1}${phone2}${phone3}`;
    if (fullPhone.length === 10) {
      setValue("local_phone_number", fullPhone, {
        shouldValidate: true,
        shouldDirty: true,
      });
    }
  }, [phone1, phone2, phone3, setValue]);

  useEffect(() => {
    trigger([
      "veterans_ssn_part1",
      "veterans_ssn_part2",
      "veterans_ssn_part3",
      "veterans_telephone_area_code",
      "veterans_telephone_operator_code",
      "veterans_telephone_line_number",
      "local_phone_number",
    ]);
  }, [ssn1, ssn2, ssn3, phone1, phone2, phone3, trigger]);

  const hasSSNError =
    errors.veterans_ssn_part1 ||
    errors.veterans_ssn_part2 ||
    errors.veterans_ssn_part3;

  const hasPhoneError =
    errors.veterans_telephone_area_code ||
    errors.veterans_telephone_operator_code ||
    errors.veterans_telephone_line_number;

  return (
    <div className="space-y-8">
      {/* International Phone Number */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-medium md:text-base dark:text-black text-[12px] pb-1">
            Phone Number
          </span>
        </label>

        <PhoneInput
          country={"us"}
          value={internationalPhoneNumber || ""}
          onChange={(phone) => {
            const cleanedPhone = phone.replace(/[^0-9]/g, "");
            setValue("veterans_international_phone", cleanedPhone, {
              shouldValidate: true,
              shouldDirty: true,
            });
            trigger("veterans_international_phone");
          }}
          inputProps={{
            name: "veterans_international_phone",
            required: true,
            className:
              "input input-bordered w-full dark:bg-white dark:border-black dark:text-black py-5 pl-12",
          }}
          containerClass="w-full"
          buttonClass="!bg-white !text-black"
          dropdownClass="!bg-white !text-black"
          specialLabel={false}
        />

        <input
          type="hidden"
          {...register("veterans_international_phone", {
            required: "Input valid number",
          })}
        />

        {errors["veterans_international_phone"] && (
          <label className="label">
            <span className="label-text-alt text-error text-sm pt-1">
              {errors["veterans_international_phone"]?.message}
            </span>
          </label>
        )}
      </div>

      {/* Local Phone Number - 3-3-4 format */}
      <div className="form-control">
        <label className="label">
          <span className="label-text font-medium md:text-base dark:text-black text-[12px] pb-1">
            Local Phone Number
          </span>
        </label>

        <div className="flex items-center gap-3 justify-center md:justify-start">
          <input
            type="text"
            inputMode="numeric"
            maxLength={3}
            placeholder="123"
            value={phone1}
            ref={phone1Ref}
            className={`input input-bordered w-24 text-center text-lg tracking-widest dark:bg-white text-[12px] dark:text-black dark:border-black remove-arrow ${
              errors.veterans_telephone_area_code
                ? "input-error border-red-500"
                : ""
            }`}
            onChange={(e) =>
              handleInput(e, "veterans_telephone_area_code", 3, phone2Ref)
            }
            onPaste={blockTextPaste}
            onKeyDown={blockNonNumericKeys}
            {...register("veterans_telephone_area_code", {
              required: "First 3 digits required",
              pattern: {
                value: /^\d{3}$/,
                message: "Must be exactly 3 digits",
              },
            })}
          />

          <span className="text-lg font-light text-gray-500">–</span>

          <input
            type="text"
            inputMode="numeric"
            maxLength={3}
            placeholder="456"
            value={phone2}
            ref={phone2Ref}
            className={`input input-bordered w-24 text-center text-base dark:bg-white dark:text-black dark:border-black ${
              errors.veterans_telephone_operator_code
                ? "input-error border-red-500"
                : ""
            }`}
            onChange={(e) =>
              handleInput(e, "veterans_telephone_operator_code", 3, phone3Ref)
            }
            onPaste={blockTextPaste}
            onKeyDown={blockNonNumericKeys}
            {...register("veterans_telephone_operator_code", {
              required: "Middle 3 digits required",
              pattern: {
                value: /^\d{3}$/,
                message: "Must be exactly 3 digits",
              },
            })}
          />

          <span className="text-lg font-light text-gray-500">–</span>

          <input
            type="text"
            inputMode="numeric"
            maxLength={4}
            placeholder="7890"
            value={phone3}
            ref={phone3Ref}
            className={`input input-bordered w-28 text-center text-base dark:bg-white dark:text-black dark:border-black ${
              errors.veterans_telephone_line_number
                ? "input-error border-red-500"
                : ""
            }`}
            onChange={(e) =>
              handleInput(e, "veterans_telephone_line_number", 4, null)
            }
            onPaste={blockTextPaste}
            onKeyDown={blockNonNumericKeys}
            {...register("veterans_telephone_line_number", {
              required: "Last 4 digits required",
              pattern: {
                value: /^\d{4}$/,
                message: "Must be exactly 4 digits",
              },
            })}
          />
        </div>

        {/* Hidden field for complete phone number */}
        <input
          type="hidden"
          {...register("local_phone_number", {
            required: "Please complete the phone number",
            pattern: {
              value: /^\d{10}$/,
              message: "Must be exactly 10 digits",
            },
          })}
        />

        {/* Phone Error Messages */}
        {hasPhoneError && (
          <label className="label pt-2">
            <span className="label-text-alt text-error text-sm">
              {errors.veterans_telephone_area_code?.message ||
                errors.veterans_telephone_operator_code?.message ||
                errors.veterans_telephone_line_number?.message ||
                "Please complete all 10 digits of phone number"}
            </span>
          </label>
        )}

        {errors.local_phone_number && !hasPhoneError && (
          <label className="label pt-2">
            <span className="label-text-alt text-error text-sm">
              {errors.local_phone_number.message}
            </span>
          </label>
        )}
      </div>

      <div className="flex flex-col md:flex-row md:items-start md:justify-between md:gap-10 gap-6">
        {/* Veteran's Social Security Number */}
        <div className="form-control md:basis-6/12">
          <label className="label">
            <span className="label-text font-medium md:text-base dark:text-black text-[12px] pb-1">
              Veteran's Social Security Number
            </span>
          </label>

          <div className="flex items-center gap-3 justify-center md:justify-start">
            <input
              type="text"
              inputMode="numeric"
              maxLength={3}
              placeholder="123"
              value={ssn1}
              ref={ssn1Ref}
              className={`input input-bordered w-24 text-center text-lg tracking-widest dark:bg-white text-[12px] dark:text-black dark:border-black remove-arrow ${
                errors.veterans_ssn_part1 ? "input-error border-red-500" : ""
              }`}
              onChange={(e) => handleInput(e, "veterans_ssn_part1", 3, ssn2Ref)}
              onPaste={blockTextPaste}
              onKeyDown={blockNonNumericKeys}
              {...register("veterans_ssn_part1", {
                required: "First 3 digits required",
                pattern: {
                  value: /^\d{3}$/,
                  message: "Must be exactly 3 digits",
                },
              })}
            />

            <span className="text-lg font-light text-gray-500">–</span>

            <input
              type="text"
              inputMode="numeric"
              maxLength={2}
              placeholder="45"
              value={ssn2}
              ref={ssn2Ref}
              className={`input input-bordered w-20 text-center text-base dark:bg-white dark:text-black dark:border-black ${
                errors.veterans_ssn_part2 ? "input-error border-red-500" : ""
              }`}
              onChange={(e) => handleInput(e, "veterans_ssn_part2", 2, ssn3Ref)}
              onPaste={blockTextPaste}
              onKeyDown={blockNonNumericKeys}
              {...register("veterans_ssn_part2", {
                required: "Middle 2 digits required",
                pattern: {
                  value: /^\d{2}$/,
                  message: "Must be exactly 2 digits",
                },
              })}
            />

            <span className="text-lg font-light text-gray-500">–</span>

            <input
              type="text"
              inputMode="numeric"
              maxLength={4}
              placeholder="6789"
              value={ssn3}
              ref={ssn3Ref}
              className={`input input-bordered w-28 text-center text-base dark:bg-white dark:text-black dark:border-black ${
                errors.veterans_ssn_part3 ? "input-error border-red-500" : ""
              }`}
              onChange={(e) => handleInput(e, "veterans_ssn_part3", 4, null)}
              onPaste={blockTextPaste}
              onKeyDown={blockNonNumericKeys}
              {...register("veterans_ssn_part3", {
                required: "Last 4 digits required",
                pattern: {
                  value: /^\d{4}$/,
                  message: "Must be exactly 4 digits",
                },
              })}
            />
          </div>

          {/* SSN Error Messages */}
          {hasSSNError && (
            <label className="label pt-2">
              <span className="label-text-alt text-error text-sm">
                {errors.veterans_ssn_part1?.message ||
                  errors.veterans_ssn_part2?.message ||
                  errors.veterans_ssn_part3?.message ||
                  "Please complete all 9 digits of SSN"}
              </span>
            </label>
          )}
        </div>

        {/* Service number / DOD ID Number */}
        <div className="form-control md:basis-6/12">
          <label className="label">
            <span className="label-text font-medium md:text-base text-[12px] dark:text-black pb-1">
              Service number / DOD ID Number (if applicable)
            </span>
          </label>

          <input
            maxLength={10}
            type="text"
            placeholder="Enter service or DOD ID number"
            className="input input-bordered text-base w-full dark:bg-white dark:border-black dark:text-black"
            {...register("veterans_service_number", {
              pattern: {
                value: /^[a-zA-Z0-9\s\-]*$/,
                message: "Enter a valid service or DOD ID number",
              },
            })}
          />

          {errors?.veterans_service_number && (
            <label className="label">
              <span className="label-text-alt text-error text-sm pt-1">
                {errors.veterans_service_number.message}
              </span>
            </label>
          )}
        </div>
      </div>
    </div>
  );
}
