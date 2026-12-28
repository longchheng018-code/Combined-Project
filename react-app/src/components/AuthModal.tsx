import { useState } from "react";

type Props = {
  show: boolean;
  mode: "login" | "register";
  onClose: () => void;
  onSubmit: (
    name: string,
    phone: string,
    password: string
  ) => void;
  onSwitch: () => void;
};

function AuthModal({
  show,
  mode,
  onClose,
  onSubmit,
  onSwitch,
}: Props) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  if (!show) return null;

  function submit() {
    onSubmit(name, phone, password);
  }

  return (
    <div className="auth-modal">
      <div className="auth-box">
        <button
          className="close-button"
          onClick={onClose}
        >
          ×
        </button>

        <h2>
          {mode === "login" ? "Login" : "Register"}
        </h2>

        {mode === "register" && (
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        )}

        <input
          type="text"
          placeholder="Phone Number"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
        />

        <div className="password-box">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          <button
            type="button"
            className="show-password-button"
            onClick={() =>
              setShowPassword(!showPassword)
            }
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <button
          className="auth-submit-button"
          onClick={submit}
        >
          {mode === "login" ? "Login" : "Register"}
        </button>

        <p>
          {mode === "login"
            ? "Don't have an account?"
            : "Already have an account?"}{" "}
          <button
            className="switch-auth-button"
            onClick={onSwitch}
          >
            {mode === "login" ? "Register" : "Login"}
          </button>
        </p>
      </div>
    </div>
  );
}

export default AuthModal;
