import './App.css';

function App() {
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

				<div className="action_row">
					<span className="action_text">Κείμενο 1</span>
					<button className="keep_button">
						Αναζήτησε κτηνίατρο
					</button>
				</div>

				<div className="action_row">
					<span className="action_text">Δήλωσέ εύρεση</span>
					<button className="not_keep_button">
						Ενημέρωση ιδιοκτήτη
					</button>
				</div>
			</div>

		</div>
	);
}

export default App;
