import '../styles/Home.css';
import { useNavigate } from "react-router-dom";
import vetIcon from '../media/vet_icon.png'; 
import ownerIcon from '../media/owner_icon.png';
import GreenTick from '../components/GreenTick.js'

function Home() {
    const navigate = useNavigate();

	return (
		<div className="HomeScreen">

			{/*========== titles ==========*/}
			<div className="Title">
				<p>
					Τα πάντα για το κατοικίδιό σου
				</p>
			</div>
			<div className="minititle">
				<p>
					Online, γρήγορα, εύκολα!
				</p>
			</div>

			{/*================ found pet stuff ================*/}
			<div className="Found_pet">
				<p className="found_text">Βρήκες χαμένο κατοικίδιο;</p>
				<button className="keep_button" onClick={() => navigate("vet_search")}>
					Αναζήτησε κτηνίατρο
				</button>
				
				<button className="not_keep_button" onClick={() => navigate("/found_pet")}>
					Ενημέρωση ιδιοκτήτη
				</button>
			</div>

            {/*================ quick info sections ================*/}
            <div className="InfoSectionContainer">
                
                {/* --- left column: vet --- */}
                <div className="InfoColumn">
                    <img src={vetIcon} alt="Κτηνίατρος" className="InfoIcon" />
                    <h3>Κτηνίατρος</h3>
                    
                    <div className="FeatureList">
                        <div className="FeatureItem" onClick={() => navigate('/vet/register')}>
                            <GreenTick />
                            <span>Καταχώριση νέου κατοικιδίου</span>
                        </div>
                        <div className="FeatureItem" onClick={() => navigate('/vet/appointments')}>
                            <GreenTick />
                            <span>Διαχείριση ραντεβού</span>
                        </div>
                        <div className="FeatureItem" onClick={() => navigate('/vet/records')}>
                            <GreenTick />
                            <span>Καταγραφή ιατρικών πράξεων</span>
                        </div>
                    </div>
                </div>

                {/* --- right column: owner --- */}
                <div className="InfoColumn">
                    <img src={ownerIcon} alt="Ιδιοκτήτης" className="InfoIcon" />
                    <h3>Ιδιοκτήτης</h3>

                    <div className="FeatureList">
                        <div className="FeatureItem" onClick={() => navigate('/owner/health-book')}>
                            <GreenTick />
                            <span>Πρόσβαση στο βιβλιάριο υγείας</span>
                        </div>
                        <div className="FeatureItem" onClick={() => navigate('/owner/lost-found')}>
                            <GreenTick />
                            <span>Δήλωση απώλειας/εύρεσης</span>
                        </div>
                        <div className="FeatureItem" onClick={() => navigate('/owner/search-vet')}>
                            <GreenTick />
                            <span>Αναζήτηση & αξιολόγηση κτηνιάτρου</span>
                        </div>
                    </div>
                </div>

            </div>
            
            <div className="ExtraText">
                <p>...και άλλες διαθέσιμες υπηρεσίες για τη διαχείριση και την φροντίδα κατοικιδίων</p>
            </div>

		</div>
	);
}

export default Home;