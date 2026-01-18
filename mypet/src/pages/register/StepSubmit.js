import { useRegister } from "./RegisterContext";
import { useNavigate } from "react-router-dom";

export default function StepSubmit() {
  const { state, dispatch } = useRegister();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    let payload;

    if (state.role === "owner") {
      payload = {
        ...state.owner,
        role: "owner",
        email: state.account.email,
        password: state.account.password,
      };
    }

    if (state.role === "vet") {
      payload = {
        ...state.vet,
        role: "vet",
        email: state.account.email,
        password: state.account.password,
      };
    }

    try {
      const res = await fetch("http://localhost:5000/users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      if (!res.ok) {
        alert("Η εγγραφή απέτυχε");
        return;
      }

      const savedUser = await res.json();

      // TEMP login
      localStorage.setItem("user", JSON.stringify(savedUser));
      localStorage.setItem("userId", savedUser.id);

      // reset register state
      dispatch({ type: "RESET_REGISTER" });

      if (savedUser.role === "owner") {
        navigate("/owner");
      } else {
        navigate("/vet");
      }

    } catch (error) {
      console.error(error);
      alert("Σφάλμα σύνδεσης");
    }
  };

  return (
    <button onClick={handleSubmit}>
      Ολοκλήρωση Εγγραφής
    </button>
  );
}