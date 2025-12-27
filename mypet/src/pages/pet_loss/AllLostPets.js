import '../../styles/AllLostPets.css';
import Header from '../../components/Header.js'
import { useNavigate } from "react-router-dom";

function AllLostPets() {
    const navigate = useNavigate();

	return (
		<div className='all_lost_pets'>
            <Header />
            Σελίδα υπό κατασκευή
        </div>
    );
}

export default AllLostPets;