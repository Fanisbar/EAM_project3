import '../../styles/LostPet.css';
import Header from '../../components/Header.js'
import { Link } from 'react-router-dom';
import { useNavigate } from "react-router-dom";

function LostPet() {
    const navigate = useNavigate();

    return (
        <div className="lostpet-page">
            <Header />

            <div className='nav'>
                <button className="back-button" onClick={() => navigate("/all_lost_pets")}>
                    <span className="arrow">←</span>
                    Aπολεσθέντα κατοικίδια
                </button>
                <p className="breadcrumb">
                    <Link to="/">Αρχική</Link>
                    &nbsp;&gt;&nbsp;
                    <Link to="/all_lost_pets">Απολεσθέντα κατοικίδια</Link>
                    &nbsp;&gt;&nbsp;
                    <span className="current">Απολεσθέν κατοικίδιο</span>
                </p>
            </div>

            <div className="lostpet-container">

                <h1 className="title">Χάθηκε ένα κατοικίδιο!</h1>

                <div className="lostpet-card">
                    <p className="pet-text">
                        <strong>Ο Ρεξ</strong> χάθηκε στην περιοχή <strong>Ζωγράφου, Αθήνα</strong> στις
                        <strong> 11/11/2024</strong>. Είναι <strong>σκύλος</strong> είδους <strong>Τζακ Ράσελ</strong> και ο ιδιοκτήτης
                        σημείωσε: <em>“Έχει λευκό τρίχωμα με καφέ κηλίδες, όταν χάθηκε φορούσε ένα πράσινο κολάρο χωρίς λουρί.”</em>
                    </p>
                </div>

                <p className="question">Βρήκες αυτό το κατοικίδιο;</p>

                <button className="report-button" onClick={() => navigate("/report_found")}>
                    Καταχώρισέ το
                </button>
            </div>
        </div>
    );
}

export default LostPet;
