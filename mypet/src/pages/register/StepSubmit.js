import { useRegister } from "./RegisterContext";
import { useNavigate } from "react-router-dom";

export default function StepSubmit() {
  const { state, dispatch } = useRegister();
  const navigate = useNavigate();

  const handleSubmit = async () => {
    let payload;

    if (state.role === "owner") {
      payload = {
        role: "owner",
        email: state.account.email,
        password: state.account.password,
        ...state.owner,
      };
    }

    if (state.role === "vet") {
      payload = {
        role: "vet",
        email: state.account.email,
        password: state.account.password,
        ...state.vet,
      };
    }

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

    // reset register state
    dispatch({ type: "RESET_REGISTER" });

    navigate(state.role === "owner" ? "/owner" : "/vet");
  };

  return (
    <button onClick={handleSubmit}>
      Ολοκλήρωση Εγγραφής
    </button>
  );
}
