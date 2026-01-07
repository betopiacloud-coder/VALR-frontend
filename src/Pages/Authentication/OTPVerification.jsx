

import { useState, useRef, useEffect } from "react";
import { useForm } from "react-hook-form";
import { useLocation, useNavigate } from "react-router-dom";
import {
  useForgetPasswordMutation,
  useOtpVerificationMutation,
} from "../../redux/features/baseApi";
import { Toaster, toast } from "sonner";

const OTPVerification = () => {
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    formState: { errors },
  } = useForm();

  const [otpVerify, setOTPVerify] = useState(false);
  const [email, setEmail] = useState("");
  const [timeLeft, setTimeLeft] = useState(60);

  const inputRefs = useRef([]);
  const navigate = useNavigate();
  const location = useLocation();

  const type = location.state?.type;
  console.log(type, "from where am i");

  const [otpVerification, { isLoading: verifying }] =
    useOtpVerificationMutation();
  const [forgetPassword, { isLoading: resending }] =
    useForgetPasswordMutation();

  useEffect(() => {
    const storedEmail = localStorage.getItem("email");
    if (storedEmail) {
      setEmail(storedEmail);
    } else {
      toast.error("No email found. Please start from the beginning.");
      navigate("/forgot_password");
    }
  }, [navigate]);

  useEffect(() => {
    if (timeLeft <= 0) return;

    const intervalId = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);

    return () => clearInterval(intervalId);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
  };

  const handleChange = (e, index) => {
    const value = e.target.value.replace(/[^0-9]/g, "");
    if (value.length > 0) {
      setValue(`otp${index + 1}`, value.slice(-1), { shouldValidate: true });
      if (index < 5) {
        inputRefs.current[index + 1]?.focus();
      }
    }
  };

  const handleKeyDown = (e, index) => {
    if (e.key === "Backspace" && !e.target.value && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  const onSubmit = async (data) => {
    const otp = Object.keys(data)
      .sort()
      .map((key) => data[key])
      .join("");

    if (otp.length !== 6) {
      toast.error("Please enter all 6 digits");
      return;
    }

    setOTPVerify(true);
    try {
      await otpVerification({
        email: email,
        otp,
        type,
      }).unwrap();

      localStorage.setItem("otp", otp);
      toast.success("OTP verified successfully!");
      reset();
      inputRefs.current.forEach((ref) => {
        if (ref) ref.value = "";
      });

      // Conditional Redirection based on type
      setTimeout(() => {
        if (type === "registration") {
          navigate("/login");
        } else if (type === "password_reset") {
          navigate("/reset_password");
        } else {
          // Default fallback
          navigate("/login");
        }
      }, 1500);
    } catch (error) {
      console.error("Verification Error:", error);
      toast.error(error?.data?.message || "Invalid or expired OTP. Try again.");
    } finally {
      setOTPVerify(false);
    }
  };

  const handleResend = async () => {
    if (resending) return;

    try {
      await forgetPassword({ email }).unwrap();
      toast.success("New verification code sent!");
      setTimeLeft(300); // Reset to full 5 minutes
      reset();
      inputRefs.current.forEach((ref) => {
        if (ref) ref.value = "";
      });
    } catch (error) {
      console.error("Resend Error:", error);
      toast.error(error?.data?.message || "Failed to resend code. Try again.");
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#0B2A52] text-white">
      <Toaster position="bottom-right" richColors />
      <div className="max-w-md w-full p-4 md:px-0">
        <h2 className="md:text-3xl text-2xl font-bold mb-2">
          Account Verification
        </h2>
        <p className="text-sm text-gray-300 mb-10">
          Enter the code sent to{" "}
          <span className="font-semibold text-white">
            {email || "your email"}
          </span>
        </p>

        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="flex md:gap-4 gap-2 justify-between mb-6">
            {[...Array(6)].map((_, index) => (
              <input
                key={index}
                type="text"
                maxLength="1"
                {...register(`otp${index + 1}`, { required: true })}
                ref={(el) => (inputRefs.current[index] = el)}
                onChange={(e) => handleChange(e, index)}
                onKeyDown={(e) => handleKeyDown(e, index)}
                className={`md:w-14 md:h-14 w-12 h-12 text-2xl text-center bg-white text-black rounded-md border focus:border-[#B31942] outline-none transition-all ${
                  errors[`otp${index + 1}`]
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              />
            ))}
          </div>

          <button
            type="submit"
            disabled={otpVerify || verifying}
            className="w-full bg-[#B31942] py-3 rounded-md text-white uppercase font-semibold hover:opacity-90 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
          >
            {otpVerify || verifying ? (
              <span className="loading loading-bars loading-sm"></span>
            ) : (
              "Verify OTP"
            )}
          </button>
        </form>

        <div className="mt-6 text-gray-300 text-end text-sm">
          {timeLeft > 0 ? (
            <p>
              Resend code in{" "}
              <span className="text-white font-mono font-bold">
                {formatTime(timeLeft)}
              </span>
            </p>
          ) : (
            <p>
              Didn’t receive code?{" "}
              <button
                type="button"
                onClick={handleResend}
                disabled={resending}
                className="text-[#B31942] font-semibold hover:underline disabled:opacity-50"
              >
                {resending ? "Sending..." : "Resend"}
              </button>
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default OTPVerification;
