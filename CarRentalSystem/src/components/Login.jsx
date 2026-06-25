import React from "react";
import { useAppContext } from "../context/AppContext";
import toast from "react-hot-toast";

const Login = () => {
  const { setShowLogin, axios, setToken, navigate, fetchUser } =
    useAppContext();

  const [state, setState] = React.useState("login"); // login, register, forgot
  const [step, setStep] = React.useState("form"); // form, otp

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [otp, setOtp] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  const saveLogin = async (token) => {
    localStorage.setItem("token", token);
    axios.defaults.headers.common["Authorization"] = token;
    setToken(token);
    await fetchUser();
    setShowLogin(false);
    navigate("/");
  };

  const onSubmitHandler = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      if (state === "register" && step === "form") {
        const { data } = await axios.post("/api/user/register", {
          name,
          email,
          password,
        });

        if (data.success) {
          toast.success(data.message || "OTP sent to your email");
          setStep("otp");
        } else {
          toast.error(data.message);
        }
        return;
      }

      if (state === "register" && step === "otp") {
        const { data } = await axios.post("/api/user/verify-otp", {
          email,
          otp,
        });

        if (data.success) {
          await saveLogin(data.token);
          toast.success("Account verified successfully");
        } else {
          toast.error(data.message);
        }
        return;
      }

      if (state === "forgot" && step === "form") {
        const { data } = await axios.post("/api/user/forgot-password", {
          email,
        });

        if (data.success) {
          toast.success(data.message || "OTP sent to your email");
          setStep("otp");
        } else {
          toast.error(data.message);
        }
        return;
      }

      if (state === "forgot" && step === "otp") {
        const { data } = await axios.post("/api/user/reset-password", {
          email,
          otp,
          password,
        });

        if (data.success) {
          toast.success("Password reset successfully");
          setState("login");
          setStep("form");
          setPassword("");
          setOtp("");
        } else {
          toast.error(data.message);
        }
        return;
      }

      const { data } = await axios.post("/api/user/login", {
        email,
        password,
      });

      if (data.success) {
        await saveLogin(data.token);
        toast.success("Login successful");
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const switchMode = (mode) => {
    setState(mode);
    setStep("form");
    setOtp("");
    setPassword("");
  };

  return (
    <div
      onClick={() => setShowLogin(false)}
      className="fixed top-0 bottom-0 left-0 right-0 z-100 flex items-center text-sm text-gray-600 bg-black/50"
    >
      <form
        onSubmit={onSubmitHandler}
        onClick={(e) => e.stopPropagation()}
        className="flex flex-col gap-4 m-auto items-start p-8 py-12 w-80 sm:w-[352px] rounded-lg shadow-xl border border-gray-200 bg-white"
      >
        <p className="text-2xl font-medium m-auto">
          <span className="text-primary">User</span>{" "}
          {state === "forgot"
            ? step === "otp"
              ? "Reset Password"
              : "Forgot Password"
            : state === "login"
            ? "Login"
            : step === "otp"
            ? "Verify OTP"
            : "Sign Up"}
        </p>

        {state === "register" && step === "form" && (
          <div className="w-full">
            <p>Name</p>
            <input
              onChange={(e) => setName(e.target.value)}
              value={name}
              placeholder="type here"
              className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary"
              type="text"
              required
            />
          </div>
        )}

        <div className="w-full">
          <p>Email</p>
          <input
            onChange={(e) => setEmail(e.target.value)}
            value={email}
            placeholder="type here"
            className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary"
            type="email"
            required
            disabled={step === "otp"}
          />
        </div>

        {step === "otp" && (
          <div className="w-full">
            <p>OTP Code</p>
            <input
              onChange={(e) => setOtp(e.target.value)}
              value={otp}
              placeholder="Enter OTP"
              className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary"
              type="text"
              required
            />
          </div>
        )}

        {(state === "login" ||
          state === "register" ||
          (state === "forgot" && step === "otp")) && (
          <div className="w-full">
            <p>{state === "forgot" ? "New Password" : "Password"}</p>
            <input
              onChange={(e) => setPassword(e.target.value)}
              value={password}
              placeholder="type here"
              className="border border-gray-200 rounded w-full p-2 mt-1 outline-primary"
              type="password"
              required
            />
          </div>
        )}

        {state === "login" && (
          <>
            <p>
              Forgot password?{" "}
              <span
                onClick={() => switchMode("forgot")}
                className="text-primary cursor-pointer"
              >
                click here
              </span>
            </p>

            <p>
              Create an account?{" "}
              <span
                onClick={() => switchMode("register")}
                className="text-primary cursor-pointer"
              >
                click here
              </span>
            </p>
          </>
        )}

        {state === "register" && (
          <p>
            Already have account?{" "}
            <span
              onClick={() => switchMode("login")}
              className="text-primary cursor-pointer"
            >
              click here
            </span>
          </p>
        )}

        {state === "forgot" && (
          <p>
            Back to login?{" "}
            <span
              onClick={() => switchMode("login")}
              className="text-primary cursor-pointer"
            >
              click here
            </span>
          </p>
        )}

        <button
          disabled={loading}
          className="bg-primary hover:bg-blue-800 transition-all text-white w-full py-2 rounded-md cursor-pointer disabled:opacity-60"
        >
          {loading
            ? "Please wait..."
            : state === "register" && step === "otp"
            ? "Verify OTP"
            : state === "register"
            ? "Create Account"
            : state === "forgot" && step === "otp"
            ? "Reset Password"
            : state === "forgot"
            ? "Send OTP"
            : "Login"}
        </button>
      </form>
    </div>
  );
};

export default Login;