import '../styles/Home.css';
import { useNavigate } from "react-router-dom";

function Home() {
    const navigate = useNavigate();

	return (
		<div className="HomeScreen">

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

			<div className="Found_pet">
				<p className="found_text">Βρήκες χαμμένο κατοικίδιο;</p>
				<button className="keep_button" onClick={() => navigate("vet_search")}>
					Αναζήτησε κτηνίατρο
				</button>
				
				<button className="not_keep_button" onClick={() => navigate("/found_pet")}>
					Ενημέρωση ιδιοκτήτη
				</button>
			</div>

		</div>
	);
}

export default Home;
