import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, Mail, Lock, Building2 } from "lucide-react";

// Zod schema
const loginSchema = z.object({
  username: z
    .string()
    .min(1, "username is required"),
    
  password: z.string().min(1, "Password is required"),
});

const LoginPage = () => {
  const [showPassword, setShowPassword] = useState(false);
  const [loginError, setLoginError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      username: "",
      password: "",
    },
  });

  const onSubmit = (data) => {
    setIsLoading(true);
    setLoginError("");

    setTimeout(() => {
      if (data.username === "candidate@test.com" && data.password === "123456") {
        console.log("Login successful!", data);
        reset();
      } else {
        setLoginError("Invalid username or password");
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="container">
      {/* Background blobs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-10 -left-10 w-40 h-40 bg-indigo-200 rounded-full opacity-20 animate-pulse"></div>
        <div className="absolute top-1/4 -right-10 w-32 h-32 bg-blue-200 rounded-full opacity-20 animate-pulse delay-1000"></div>
        <div className="absolute bottom-1/4 left-1/4 w-24 h-24 bg-purple-200 rounded-full opacity-20 animate-pulse delay-2000"></div>
        <div className="absolute top-1/2 right-1/4 w-20 h-20 bg-indigo-300 rounded-full opacity-15 animate-pulse delay-3000"></div>
      </div>

      {/* Card */}
      <div className="relative w-full max-w-md">
        <div className="bg-white rounded-2xl shadow-2xl p-8 backdrop-blur-sm border border-indigo-100/50">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="w-16 h-16 bg-gradient-to-r from-indigo-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
              <Building2 className="text-white" size={24} />
            </div>
            <h1 className="text-2xl font-bold text-gray-800 mb-2">
              Machine Test Portal
            </h1>
            <p className="text-indigo-600 font-medium">Candidate Login</p>
          </div>

          {/* Error message */}
          {loginError && (
            <div className="mb-6 p-3 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600 text-sm text-center">{loginError}</p>
            </div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <div className="space-y-4">
              {/* username */}
              <div>
                <label className="form-label">User Name</label>
                <div className="relative">
                  <Mail className="icon-class" size={16} />
                  <input
                    type="text"
                    {...register("username")}
                    className={`form-input ${
                      errors.username
                        ? "border-red-500"
                        : "border-indigo-200 hover:border-indigo-300"
                    }`}
                    placeholder="Enter your Username"
                  />
                </div>
                {errors.username && (
                  <p className="error-text">{errors.username.message}</p>
                )}
              </div>

              {/* Password */}
              <div>
                <label className="form-label">Password</label>
                <div className="relative">
                  <Lock className="icon-class" size={16} />
                  <input
                    type={showPassword ? "text" : "password"}
                    {...register("password")}
                    className={`form-input ${
                      errors.password
                        ? "border-red-500"
                        : "border-indigo-200 hover:border-indigo-300"
                    }`}
                    placeholder="Enter your password"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 transform -translate-y-1/2 text-indigo-400 hover:text-indigo-600 transition-colors"
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
                {errors.password && (
                  <p className="error-text">{errors.password.message}</p>
                )}
              </div>
            </div>

            {/* Forgot password */}
            <div className="flex justify-end">
              <a
                href="#"
                className="text-sm text-indigo-600 hover:text-indigo-700 font-medium transition-colors"
              >
                Forgot password?
              </a>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-gradient-to-r from-indigo-500 to-blue-600 text-white font-medium py-3 px-4 rounded-xl hover:from-indigo-600 hover:to-blue-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent mr-2"></div>
                  Signing in...
                </div>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Footer */}
          <div className="mt-6 pt-6 border-t border-indigo-100">
            <p className="text-xs text-center text-indigo-500 font-medium">
              For assessment purposes only
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
