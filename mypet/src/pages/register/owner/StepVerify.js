import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useRegister } from "../RegisterContext";
import "../../../styles/StepVerify.css";

function StepVerify() {
    const navigate = useNavigate();
    const { state } = useRegister();
    const [resent, setResent] = useState(false);

    const handleResend = () => {
        // εδώ αργότερα θα μπει API call
        setResent(true);
        setTimeout(() => setResent(false), 3000);
    };

    const handleContinue = () => {
        navigate("/register/owner/success");
    };

    return (
        <div className="step-verify">
            <h2 className="step-title">Επιβεβαίωση email</h2>

            <p className="verify-text">
                Έχουμε στείλει email επιβεβαίωσης στη διεύθυνση:
                <br />
                <strong>{state.email}</strong>
            </p>

            <p className="verify-subtext">
                Παρακαλούμε ελέγξτε τα εισερχόμενά σας και ακολουθήστε τον σύνδεσμο
                επιβεβαίωσης.
            </p>

            <button className="resend-btn" onClick={handleResend}>
                Επαναποστολή email
            </button>

            {resent && (
                <div className="resent-msg">
                    Το email στάλθηκε ξανά ✔
                </div>
            )}

            {/* Προσωρινό – μέχρι να συνδεθεί με backend */}
            <button className="next-btn" onClick={handleContinue}>
                Συνέχεια
            </button>
            <button className="test-btn" onClick={() => navigate("/register/owner/success")}>
                TEST: Επιβεβαίωση χωρίς email
            </button>

        </div>
    );
}

export default StepVerify;
