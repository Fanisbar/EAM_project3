import '../styles/Home.css';
import { useNavigate } from "react-router-dom";
import vetIcon from '../media/vet_icon.png'; 
import ownerIcon from '../media/owner_icon.png';
import GreenTick from '../components/GreenTick.js'
import Header from '../components/Header.js';

function Home() {
    const navigate = useNavigate();

    // dummy data of lost pets for now, will be changed once backend is connected
    const dummyPets = [
        { id: 1, name: 'Ρεξ', chip: '111520220900', type: 'Σκύλος', date: '11/11/2024', loc: 'Ζωγράφου, Αθήνα' },
        { id: 2, name: 'Μπιάνκα', chip: '111520220901', type: 'Γάτα', date: '03/06/2024', loc: 'Αγ. Σοφία, Πάτρα' },
        { id: 3, name: 'Μαξ', chip: '111520220902', type: 'Σκύλος', date: '26/03/2025', loc: 'Εξαπλάτανος, Πέλλα' },
        { id: 4, name: 'Μόκα', chip: '111520220903', type: 'Κουνέλι', date: '30/10/2025', loc: 'Δαύλεια, Λιβαδειά' },
    ];

	return (
        <div className="HomeScreen">
            <Header />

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

            {/*================ lost pets section ================*/}
            <div className="LostPetsSection">
                <h2 className="SectionTitle" onClick={() => navigate('/all_lost_pets')}>Απολεσθέντα κατοικίδια</h2>

                <div className="BlueContainer">
                    
                    {/* search bar */}
                    <div className="SearchWrapper">
                        <input 
                            type="text" 
                            className="SearchInput" 
                            placeholder="Αναζήτηση... (όνομα ή κωδικός μικροτσίπ)" 
                        />
                        <svg className="SearchIcon" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                            <circle cx="11" cy="11" r="8"></circle>
                            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
                        </svg>
                    </div>

                    {/* table */}
                    <div className="TableWrapper">
                        <table className="PetTable">
                            <thead>
                                <tr>
                                    <th>Όνομα</th>
                                    <th>Κωδικός μικροτσίπ</th>
                                    <th>Τύπος</th>
                                    <th>Ημερομηνία εξαφάνισης</th>
                                    <th>Τοποθεσία</th>
                                    <th></th> {/* Empty for details button column */}
                                </tr>
                            </thead>
                            <tbody>
                                {dummyPets.map((pet) => (
                                    <tr key={pet.id}>
                                        <td>{pet.name}</td>
                                        <td>{pet.chip}</td>
                                        <td>{pet.type}</td>
                                        <td>{pet.date}</td>
                                        <td>{pet.loc}</td>
                                        <td className="DetailsCell">
                                            <button 
                                                className="DetailsLink"
                                                onClick={() => navigate('/lost_pet')}
                                            >
                                                Λεπτομέρειες
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>


                </div>
                <div className="SeeMoreContainer">
                    <button className="SeeMoreBtn" onClick={() => navigate('/all_lost_pets')}>
                        Δείτε περισσότερα...
                    </button>
                </div>
            </div>


		</div>
	);
}

export default Home;