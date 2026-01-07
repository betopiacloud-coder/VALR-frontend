// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import { useNavigate } from "react-router-dom";
// import { useResetPasswordMutation } from "../../redux/features/baseApi";

// const PASSWORD_REGEX = /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

// const PasswordRecovery = () => {
//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//     watch,
//   } = useForm({
//     mode: "onChange",
//   });
//   const [resetPassword, { isLoading }] = useResetPasswordMutation();
//   const [isSubmitting, setIsSubmitting] = useState(false);
//   const [errorMessage, setErrorMessage] = useState(null);
//   const [successMessage, setSuccessMessage] = useState(null);
//   const navigate = useNavigate();

//   const password = watch("password");

//   const onSubmit = async (data) => {
//     setIsSubmitting(true);
//     setErrorMessage(null);
//     setSuccessMessage(null);
//     console.log(data);

//     const otp = localStorage.getItem("otp");
//     const email = localStorage.getItem("email");
//     const payload = {
//       new_password: data.password,
//       otp,
//       email,
//     };

//     try {
//       await resetPassword(payload).unwrap();
//       setSuccessMessage("Password reset successfully!");
//       setTimeout(() => {
//         setIsSubmitting(false);
//         navigate("/admin_login");
//       }, 1000);
//     } catch (error) {
//       console.log("error", error);
//       setIsSubmitting(false);
//       setErrorMessage("Failed to reset password. Please try again.");
//     }
//   };

//   return (
//     <section className="min-h-screen">
//       <div className="flex items-center">
//         <div className="basis-6/12 bg-[#0A3161] h-screen flex flex-col items-center justify-center">
//           <img
//             src="https://i.ibb.co.com/RZzJHnG/Group-2147225243.png"
//             alt="logo"
//           />
//         </div>

//         <div className="basis-8/12 bg-white dark:bg-white h-screen flex flex-col justify-center items-center">
//           <form
//             onSubmit={handleSubmit(onSubmit)}
//             className="text-[#0A3161] md:p-8 rounded-lg w-full md:max-w-lg"
//           >
//             <h2 className="md:text-4xl text-3xl font-bold mb-10 text-start">
//               Set New Password
//             </h2>

//             <div className="mb-6">
//               <label htmlFor="password" className="block text-sm font-semibold">
//                 Password
//               </label>
//               <input
//                 type="password"
//                 id="password"
//                 className={`w-full p-3 border rounded-lg mt-2 bg-white ${
//                   errors.password
//                     ? "border-red-500 focus:ring-red-500"
//                     : "border-gray-300 focus:border-[#B31942]"
//                 } outline-none transition-colors`}
//                 placeholder="Enter Password"
//                 {...register("password", {
//                   required: "Password is required",
//                   pattern: {
//                     value: PASSWORD_REGEX,
//                     message:
//                       "Include: 8+ chars, Upper, Lower, Number, and Special Char",
//                   },
//                 })}
//               />
//               {errors.password && (
//                 <p className="text-red-500 text-xs">
//                   {errors.password.message}
//                 </p>
//               )}
//             </div>

//             <div className="mb-6">
//               <label
//                 htmlFor="confirm_password"
//                 className="block text-sm font-semibold"
//               >
//                 Confirm Password
//               </label>
//               <input
//                 type="password"
//                 id="confirm_password"
//                 className="w-full p-3 border bg-white dark:bg-white border-gray-300 rounded-lg mt-2"
//                 placeholder="Re-type Password"
//                 {...register("confirm_password", {
//                   required: "Confirm Password is required",
//                   validate: (value) =>
//                     value === password || "Passwords do not match",
//                 })}
//               />
//               {errors.confirm_password && (
//                 <p className="text-red-500 text-xs">
//                   {errors.confirm_password.message}
//                 </p>
//               )}
//             </div>

//             <button
//               type="submit"
//               className="w-full p-3 bg-[#B31942] text-white rounded-lg font-semibold hover:bg-[#af2a4d] transition flex items-center justify-center"
//               disabled={isSubmitting || isLoading}
//             >
//               {isSubmitting || isLoading ? (
//                 <span className="loading loading-bars loading-md"></span>
//               ) : (
//                 "Reset"
//               )}
//             </button>
//           </form>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default PasswordRecovery;

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { useResetPasswordMutation } from "../../redux/features/baseApi";
import { Toaster, toast } from "sonner";
import { Eye, EyeOff } from "lucide-react"; // Import icons

const PASSWORD_REGEX = /^(?=.*\d)(?=.*[!@#$%^&*])(?=.*[a-z])(?=.*[A-Z]).{8,}$/;

const PasswordRecovery = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm({ mode: "onChange" });

  const [resetPassword, { isLoading }] = useResetPasswordMutation();
  const navigate = useNavigate();

  // State for toggling visibility
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const password = watch("password");

  const onSubmit = async (data) => {
    const otp = localStorage.getItem("otp");
    const email = localStorage.getItem("email");
    const payload = {
      new_password: data.password,
      otp,
      email,
    };

    try {
      const response = await resetPassword(payload).unwrap();
      console.log(response, "dfsafd");
      toast.success(response?.message || "Password reset successfully!");
      setTimeout(() => navigate("/admin_login"), 1500);
    } catch (error) {
      toast.error(error?.data?.message || "Failed to reset password.");
    }
  };

  return (
    <section className="min-h-screen">
      <Toaster position="bottom-right" richColors />
      <div className="flex items-center">
        <div className="basis-6/12 bg-[#0A3161] h-screen flex flex-col items-center justify-center">
          <img
            src="https://i.ibb.co.com/RZzJHnG/Group-2147225243.png"
            alt="logo"
          />
        </div>

        <div className="basis-8/12 bg-white h-screen flex flex-col justify-center items-center">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="text-[#0A3161] md:p-8 rounded-lg w-full md:max-w-lg"
          >
            <h2 className="md:text-4xl text-3xl font-bold mb-10">
              Set New Password
            </h2>

            {/* Password Field */}
            <div className="mb-6">
              <label className="block text-sm font-semibold">Password</label>
              <div className="relative">
                <input
                  type={showPassword ? "text" : "password"}
                  className={`w-full p-3 border rounded-lg mt-2 bg-white text-black outline-none pr-12 ${
                    errors.password ? "border-red-500" : "border-gray-300"
                  }`}
                  placeholder="Enter Password"
                  {...register("password", {
                    required: "Password is required",
                    pattern: {
                      value: PASSWORD_REGEX,
                      message:
                        "Must include uppercase, lowercase, number, and special character",
                    },
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-[60%] -translate-y-1/2 text-gray-500 hover:text-[#0A3161]"
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/* Confirm Password Field */}
            <div className="mb-6">
              <label className="block text-sm font-semibold">
                Confirm Password
              </label>
              <div className="relative">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  className={`w-full p-3 border rounded-lg mt-2 bg-white text-black outline-none pr-12 ${
                    errors.confirm_password
                      ? "border-red-500"
                      : "border-gray-300"
                  }`}
                  placeholder="Re-type Password"
                  {...register("confirm_password", {
                    required: "Confirm Password is required",
                    validate: (value) =>
                      value === password || "Passwords do not match",
                  })}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3 top-[60%] -translate-y-1/2 text-gray-500 hover:text-[#0A3161]"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={20} />
                  ) : (
                    <Eye size={20} />
                  )}
                </button>
              </div>
              {errors.confirm_password && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.confirm_password.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              className="w-full p-3 bg-[#B31942] text-white rounded-lg font-semibold hover:bg-[#af2a4d] transition flex items-center justify-center disabled:opacity-70"
              disabled={isLoading}
            >
              {isLoading ? (
                <span className="loading loading-bars loading-md"></span>
              ) : (
                "Reset Password"
              )}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default PasswordRecovery;
